export type RolUsuario = "ADMIN" | "MEDICO";

export type CreateUsuarioInput = {
  usuario: string;
  password: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
};

export type CreateUsuarioPayload = {
  usuario: string;
  password: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
};

export type UsuarioCreado = {
  id: string;
  usuario: string;
  nombre: string;
  email: string | null;
  rol: RolUsuario;
  activo: boolean;
  establecimientoId: string | null;
  createdAt: string;
  updatedAt: string;
  correoEnviado?: boolean;
  correoError?: string;
};

export type CreateUsuarioFormErrors = {
  usuario?: string;
  password?: string;
  nombre?: string;
  email?: string;
  rol?: string;
};

export type CreateUsuarioActionResult =
  | {
      success: true;
      data: UsuarioCreado;
      message: string;
      correoEnviado: boolean;
    }
  | {
      success: false;
      message: string;
      fieldErrors?: CreateUsuarioFormErrors;
    };
