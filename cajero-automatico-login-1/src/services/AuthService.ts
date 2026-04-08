import { Usuario } from "../models/Usuario";
import { UsuarioRepository } from "../repositories/UsuarioRepository";
import { verifyPassword } from "../utils/crypto";

export class AuthService {
  constructor(private readonly usuarioRepo: UsuarioRepository) {}

  async login(documento: string, password: string): Promise<Usuario> {
    const usuario = this.usuarioRepo.buscarPorDocumento(documento);

    if (!usuario) {
      throw new Error("Usuario no encontrado.");
    }

    const passwordOk = await verifyPassword(password, usuario.passwordHash);

    if (!passwordOk) {
      throw new Error("Contraseña incorrecta.");
    }

    return usuario;
  }
}
