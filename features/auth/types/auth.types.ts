export type LoginCredentials = {
  usuario: string;
  password: string;
};

export type AuthUser = {
  id: string;
  usuario: string;
  nombre?: string;
  rol?: string;
};

export type LoginResponse = {
  accessToken: string;
  user: AuthUser;
};

export type LoginFormErrors = {
  usuario?: string;
  password?: string;
};

export type LoginActionResult =
  | { success: true; data: LoginResponse }
  | { success: false; message: string; fieldErrors?: LoginFormErrors };
