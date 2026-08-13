import { AuthUser } from "@/types/realtime";

/** Tiny in-memory delay helper so mock responses feel like a real network call. */
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let mockUserSeq = 1;

export const mockBackend = {
  async login(phone: string) {
    await delay(600);
    return { requestId: `otp_${Date.now()}`, phone };
  },
  async verifyOtp(phone: string, otp: string) {
    await delay(600);
    // Accept any 6-digit code in mock mode, e.g. 123456.
    if (!/^\d{6}$/.test(otp)) {
      const err: any = new Error("Invalid OTP. Enter the 6-digit code.");
      err.isMock = true;
      throw err;
    }
    const user: AuthUser = {
      id: `user_${mockUserSeq++}`,
      phone,
      name: "",
      avatar: "https://i.pravatar.cc/150?u=" + phone,
      about: "Hey there! I am using WhatsApp Clone.",
    };
    return {
      accessToken: `mock_access_${Date.now()}`,
      refreshToken: `mock_refresh_${Date.now()}`,
      user,
      isNewUser: true,
    };
  },
  async updateProfile(patch: Partial<AuthUser>) {
    await delay(400);
    return patch;
  },
  async refresh(_refreshToken: string) {
    await delay(300);
    return { accessToken: `mock_access_${Date.now()}`, refreshToken: `mock_refresh_${Date.now()}` };
  },
};
