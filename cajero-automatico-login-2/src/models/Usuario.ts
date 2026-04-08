export interface IUsuario {
  documento: string;
  nombre: string;
  passwordHash: string;
  numeroCuenta: string;
}

export class Usuario implements IUsuario {
  constructor(
    public documento: string,
    public nombre: string,
    public passwordHash: string,
    public numeroCuenta: string
  ) {}
}
