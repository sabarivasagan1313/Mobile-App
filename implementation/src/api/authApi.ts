import { apiClient, normalizeError } from "@/api/client";
import { API_ENDPOINTS } from "@/constants/api";
import { ENV } from "@/config/env";
import { mockBackend } from "@/api/mockBackend";
import { AuthUser } from "@/types/realtime";

export interface VerifyOtpResult {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
  isNewUser: boolean;
}

export const authApi = {
  async requestOtp(phone: string): Promise<{ requestId: string }> {
    if (ENV.USE_MOCK_API) return mockBackend.login(phone);
    try {
      const { data } = await apiClient.post(API_ENDPOINTS.LOGIN, { phone });
      return data;
    } catch (e) {
      throw normalizeError(e as any);
    }
  },

  async verifyOtp(phone: string, otp: string): Promise<VerifyOtpResult> {
    if (ENV.USE_MOCK_API) return mockBackend.verifyOtp(phone, otp) as Promise<VerifyOtpResult>;
    try {
      const { data } = await apiClient.post(API_ENDPOINTS.VERIFY_OTP, { phone, otp });
      return data;
    } catch (e) {
      throw normalizeError(e as any);
    }
  },

  async updateProfile(patch: Partial<AuthUser>): Promise<Partial<AuthUser>> {
    if (ENV.USE_MOCK_API) return mockBackend.updateProfile(patch);
    try {
      const { data } = await apiClient.put(API_ENDPOINTS.PROFILE, patch);
      return data;
    } catch (e) {
      throw normalizeError(e as any);
    }
  },

  async logout(): Promise<void> {
    if (ENV.USE_MOCK_API) return;
    try {
      await apiClient.post(API_ENDPOINTS.LOGOUT);
    } catch {
      // logging out client-side regardless of server result
    }
  },
};
