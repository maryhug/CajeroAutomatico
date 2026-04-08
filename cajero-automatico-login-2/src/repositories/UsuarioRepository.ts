import * as fs from "node:fs";
import * as path from "node:path";
import { Usuario } from "../models/Usuario";
import { buscarPorPropiedad } from "../utils/validaciones";

type UsuarioRecord = {
  documento: string;
  nombre: string;
  passwordHash: string;
  numeroCuenta: string;
};

export class UsuarioRepository {
  private readonly filePath = path.resolve(process.cwd(), "data/usuarios.json");

  obtenerTodos(): Usuario[] {
    const raw = fs.readFileSync(this.filePath, "utf-8");
    const data = JSON.parse(raw) as UsuarioRecord[];

    return data.map(
      (u) => new Usuario(u.documento, u.nombre, u.passwordHash, u.numeroCuenta)
    );
  }

  buscarPorDocumento(documento: string): Usuario | undefined {
    return buscarPorPropiedad(this.obtenerTodos(), "documento", documento);
  }
}
