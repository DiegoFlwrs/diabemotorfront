import { apiClient } from "@/lib/api/client";
import type {
  LoginCredentials,
  LoginResponse,
} from "@/features/auth/types/auth.types";

export async function login(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  return apiClient<LoginResponse>("/login", {
    method: "POST",
    body: credentials,
  });
}
