import { HttpStatus, RouterKey } from "@/const";
import { useAccessTokenStore } from "@/store/access-token.store";
import { HttpException, type HttpExceptionBody } from "@/types";

import { readEventStream, type ServerSentEvent } from "./event-stream";

export type { ServerSentEvent } from "./event-stream";

type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

const EVENT_STREAM_CONTENT_TYPE = "text/event-stream";

export interface StreamOptions {
  onEvent: (event: ServerSentEvent) => void;
  signal?: AbortSignal;
}

export interface UploadOptions {
  onUploadProgress?: (progress: number) => void;
  signal?: AbortSignal;
  fields?: Record<string, string>;
  method?: "POST" | "PATCH";
}

export type QueryParams =
  | Record<string, string | number | boolean | null | undefined>
  | Record<string, Array<string | number | boolean>>;

interface RequestConfig<TBody = unknown> {
  method: HttpMethod;
  body?: TBody;
  params?: QueryParams;
  headers?: Record<string, string>;
  retry?: boolean;
}

interface RefreshResponse {
  accessToken: string;
}

export class HttpService {
  private readonly baseUrl: string;
  private refreshPromise: Promise<string> | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private get accessToken(): string | undefined {
    return useAccessTokenStore.getState().accessToken;
  }

  private set accessToken(token: string | undefined) {
    const { setAccessToken, removeAccessToken } =
      useAccessTokenStore.getState();
    if (token) {
      setAccessToken(token);
    } else {
      removeAccessToken();
    }
  }

  private buildQuery(params?: QueryParams): string {
    if (!params) return "";

    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      if (Array.isArray(value)) {
        value.forEach((v) => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    });

    const query = searchParams.toString();
    return query ? `?${query}` : "";
  }

  private async request<TResponse, TBody = unknown>(
    url: string,
    config: RequestConfig<TBody>,
  ): Promise<TResponse> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...config.headers,
    };

    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    const query = this.buildQuery(config.params);

    const response = await fetch(`${this.baseUrl}${url}${query}`, {
      method: config.method,
      headers,
      body: config.body ? JSON.stringify(config.body) : undefined,
      credentials: "include",
    });

    if (
      response.status === HttpStatus.UNAUTHORIZED &&
      !config.retry &&
      !url.includes(RouterKey.LOGIN)
    ) {
      return this.handle401<TResponse, TBody>(url, config);
    }

    const body = (
      response.headers.get("Content-Type")?.includes("application/json")
        ? await response.json()
        : await response.text()
    ) as TResponse;

    if (!response.ok) {
      throw new HttpException(response, body as HttpExceptionBody);
    }

    return body;
  }

  private async handle401<TResponse, TBody>(
    url: string,
    config: RequestConfig<TBody>,
  ): Promise<TResponse> {
    try {
      const newAccessToken = await this.refreshToken();
      this.accessToken = newAccessToken;

      return this.request<TResponse, TBody>(url, {
        ...config,
        retry: true,
      });
    } catch {
      this.accessToken = undefined;
      throw new Error("Unauthorized");
    }
  }

  private async refreshToken(): Promise<string> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = fetch(`${this.baseUrl}/auth/refresh`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Refresh failed");
        }
        const data = (await response.json()) as RefreshResponse;
        return data.accessToken;
      })
      .finally(() => {
        this.refreshPromise = null;
      });

    return this.refreshPromise;
  }

  get<TResponse>(url: string, params?: QueryParams): Promise<TResponse> {
    return this.request<TResponse>(url, {
      method: "GET",
      params,
    });
  }

  delete<TResponse>(url: string, params?: QueryParams): Promise<TResponse> {
    return this.request<TResponse>(url, {
      method: "DELETE",
      params,
    });
  }

  post<TResponse, TBody>(
    url: string,
    body: TBody,
    params?: QueryParams,
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(url, {
      method: "POST",
      body,
      params,
    });
  }

  patch<TResponse, TBody>(
    url: string,
    body: TBody,
    params?: QueryParams,
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(url, {
      method: "PATCH",
      body,
      params,
    });
  }

  /** Sends a JSON POST request and passes every server-sent event of the response to `options.onEvent`. */
  async stream<TBody>(
    url: string,
    body: TBody,
    options: StreamOptions,
    retry = false,
  ): Promise<void> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: EVENT_STREAM_CONTENT_TYPE,
    };

    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    const response = await fetch(`${this.baseUrl}${url}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      credentials: "include",
      signal: options.signal,
    });

    if (response.status === HttpStatus.UNAUTHORIZED && !retry) {
      try {
        this.accessToken = await this.refreshToken();
      } catch {
        this.accessToken = undefined;
        throw new Error("Unauthorized");
      }

      return this.stream(url, body, options, true);
    }

    const contentType = response.headers.get("Content-Type") ?? "";

    if (
      !response.ok ||
      !contentType.includes(EVENT_STREAM_CONTENT_TYPE) ||
      !response.body
    ) {
      const errorBody = contentType.includes("application/json")
        ? await response.json()
        : await response.text();
      throw new HttpException(response, errorBody as HttpExceptionBody);
    }

    await readEventStream(response.body, options.onEvent);
  }

  async upload<TResponse>(
    url: string,
    file: File,
    fieldName: string = "file",
    params?: QueryParams,
    options?: UploadOptions,
  ): Promise<TResponse> {
    const formData = new FormData();
    Object.entries(options?.fields ?? {}).forEach(([key, value]) =>
      formData.append(key, value),
    );
    formData.append(fieldName, file);

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const query = this.buildQuery(params);

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable && options?.onUploadProgress) {
          const progress = (event.loaded / event.total) * 100;
          options.onUploadProgress(progress);
        }
      });

      if (options?.signal) {
        options.signal.addEventListener("abort", () => {
          xhr.abort();
          reject(new Error("Upload aborted"));
        });
      }

      xhr.onload = async () => {
        try {
          const contentType = xhr.getResponseHeader("content-type") || "";
          const body = contentType.includes("application/json")
            ? JSON.parse(xhr.responseText)
            : xhr.responseText;

          if (
            xhr.status === HttpStatus.UNAUTHORIZED &&
            !url.includes(RouterKey.LOGIN)
          ) {
            try {
              const newAccessToken = await this.refreshToken();
              this.accessToken = newAccessToken;

              const retryResult = await this.upload<TResponse>(
                url,
                file,
                fieldName,
                params,
                options,
              );
              resolve(retryResult);
              return;
            } catch {
              this.accessToken = undefined;
              reject(new Error("Unauthorized"));
              return;
            }
          }

          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(body as TResponse);
          } else {
            reject(
              new HttpException(
                { status: xhr.status } as Response,
                body as HttpExceptionBody,
              ),
            );
          }
        } catch {
          reject(new Error("Failed to parse response"));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Network error"));
      };

      xhr.open(
        options?.method ?? "POST",
        `${this.baseUrl}${url}${query}`,
        true,
      );
      xhr.withCredentials = true;

      if (this.accessToken) {
        xhr.setRequestHeader("Authorization", `Bearer ${this.accessToken}`);
      }

      xhr.send(formData);
    });
  }
}

export const httpService = new HttpService(import.meta.env.VITE_API_URL);
