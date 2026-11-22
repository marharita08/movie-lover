import type {
  ChangePasswordValidationSchemaType,
  EmailStepValidationSchemaType,
  EmailVerificationValidationSchemaType,
  LoginValidationSchemaType,
  NewPasswordStepValidationSchemaType,
  OtpStepValidationSchemaType,
  SignUpValidationSchemaType,
  UpdateUserValidationSchemaType,
} from "@/pages";
import type {
  AuthResponse,
  LoginWithGoogleBody,
  MessageResponse,
  ResetPasswordVerifyResponse,
  SendOtpRequest,
  User,
} from "@/types";
import type { BaseQuery } from "@/types/base-query";

import { httpService } from "../http/http.service";

export class AuthService {
  async login(
    data: LoginValidationSchemaType,
    query?: BaseQuery,
  ): Promise<AuthResponse> {
    return httpService.post<AuthResponse, LoginValidationSchemaType>(
      "/auth/login",
      data,
      query,
    );
  }

  async signup(data: SignUpValidationSchemaType): Promise<MessageResponse> {
    return httpService.post<MessageResponse, SignUpValidationSchemaType>(
      "/auth/signup",
      data,
    );
  }

  async verifyEmail(
    data: EmailVerificationValidationSchemaType,
  ): Promise<AuthResponse> {
    return httpService.post<
      AuthResponse,
      EmailVerificationValidationSchemaType
    >("/auth/verify-email", data);
  }

  async getCurrentUser(): Promise<User> {
    return httpService.get<User>("/auth/user");
  }

  async sendOtp(
    data: SendOtpRequest,
    query?: BaseQuery,
  ): Promise<MessageResponse> {
    return httpService.post<MessageResponse, SendOtpRequest>(
      "/auth/send-otp",
      data,
      query,
    );
  }

  async logout(): Promise<void> {
    return httpService.delete("/auth/logout");
  }

  async deleteAccount(id: string): Promise<void> {
    return httpService.delete(`/auth/user/${id}`);
  }

  async updateUser(data: UpdateUserValidationSchemaType): Promise<void> {
    return httpService.patch("/auth/user", data);
  }

  async forgotPassword(
    data: EmailStepValidationSchemaType,
    query?: BaseQuery,
  ): Promise<MessageResponse> {
    return httpService.post<MessageResponse, EmailStepValidationSchemaType>(
      "/auth/forgot-password",
      data,
      query,
    );
  }

  async verifyResetPassword(
    data: OtpStepValidationSchemaType,
    query?: BaseQuery,
  ): Promise<ResetPasswordVerifyResponse> {
    return httpService.post<
      ResetPasswordVerifyResponse,
      OtpStepValidationSchemaType
    >("/auth/verify-reset-password", data, query);
  }

  async resetPassword(
    data: Omit<NewPasswordStepValidationSchemaType, "confirmPassword">,
    query?: BaseQuery,
  ): Promise<void> {
    return httpService.post<
      void,
      Omit<NewPasswordStepValidationSchemaType, "confirmPassword">
    >("/auth/reset-password", data, query);
  }

  async changePassword(
    data: Omit<ChangePasswordValidationSchemaType, "confirmPassword">,
  ): Promise<void> {
    return httpService.post<
      void,
      Omit<ChangePasswordValidationSchemaType, "confirmPassword">
    >("/auth/change-password", data);
  }

  async loginWithGoogle(
    data: LoginWithGoogleBody,
    query?: BaseQuery,
  ): Promise<AuthResponse> {
    return httpService.post<AuthResponse, LoginWithGoogleBody>(
      "/auth/google",
      data,
      query,
    );
  }
}

export const authService = new AuthService();
