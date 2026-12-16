import { api } from "@/lib/api";
import { AuthResponse, LoginDto, RegisterDto, User } from "@/types/auth.type";

export const authService = {
  async register(dto: RegisterDto): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>("/auth/register", dto);
    return data;
  },

  async login(dto: LoginDto): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>("/auth/login", dto);
    return data;
  },

  async getMe(): Promise<User> {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },
};
