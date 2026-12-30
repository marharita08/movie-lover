import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ListStatus, QueryKey } from "@/const";
import { listService } from "@/services";

import { useUpdateList } from "./useUpdateList";

vi.mock("@/services", () => ({ listService: { update: vi.fn() } }));

describe("useUpdateList", () => {
  let queryClient: QueryClient;
  const updated = { id: "list-1", name: "New", status: ListStatus.PROCESSING };

  const update = async (file?: File) => {
    const { result } = renderHook(() => useUpdateList(), {
      wrapper: ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      ),
    });
    await act(() =>
      result.current.mutateAsync({ id: "list-1", name: "New", file }),
    );
  };

  beforeEach(() => {
    vi.mocked(listService.update).mockResolvedValue(updated as never);
    queryClient = new QueryClient();
    queryClient.setQueryData([QueryKey.LISTS, "list-1"], {
      ...updated,
      status: ListStatus.COMPLETED,
    });
    queryClient.setQueryData([QueryKey.GENRE_STATS, "list-1"], { Drama: 1 });
    queryClient.setQueryData([QueryKey.GENRE_STATS, "list-2"], { Drama: 2 });
  });

  it("caches the response and drops only this list's data after a file upload", async () => {
    await update(new File(["content"], "ratings.csv"));

    expect(queryClient.getQueryData([QueryKey.LISTS, "list-1"])).toEqual(
      updated,
    );
    expect(
      queryClient.getQueryData([QueryKey.GENRE_STATS, "list-1"]),
    ).toBeUndefined();
    expect(
      queryClient.getQueryData([QueryKey.GENRE_STATS, "list-2"]),
    ).toBeDefined();
  });

  it("keeps the list data after a rename", async () => {
    await update();

    expect(
      queryClient.getQueryData([QueryKey.GENRE_STATS, "list-1"]),
    ).toBeDefined();
  });
});
