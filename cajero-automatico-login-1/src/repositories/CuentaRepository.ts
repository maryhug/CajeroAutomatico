import * as fs from "node:fs";
import * as path from "node:path";
import { CuentaBancaria } from "../models/CuentaBancaria";
import { buscarPorPropiedad } from "../utils/validaciones";

type CuentaRecord = {
  numeroCuenta: string;
  titular: string;
  documentoTitular: string;
  saldo: number;
};

export class CuentaRepository {
  private readonly filePath = path.resolve(process.cwd(), "data/cuentas.json");

  obtenerTodas(): CuentaBancaria[] {
    const raw = fs.readFileSync(this.filePath, "utf-8");
    const data = JSON.parse(raw) as CuentaRecord[];

    return data.map(
      (c) => new CuentaBancaria(c.numeroCuenta, c.titular, c.documentoTitular, c.saldo)
    );
  }

  buscarPorNumero(numeroCuenta: string): CuentaBancaria | undefined {
    return buscarPorPropiedad(this.obtenerTodas(), "numeroCuenta", numeroCuenta);
  }

  guardarTodas(cuentas: CuentaBancaria[]): void {
    const serializadas = cuentas.map((c) => ({
      numeroCuenta: c.numeroCuenta,
      titular: c.titular,
      documentoTitular: c.documentoTitular,
      saldo: c.consultarSaldo()
    }));

    fs.writeFileSync(this.filePath, JSON.stringify(serializadas, null, 2), "utf-8");
  }

  actualizar(cuentaActualizada: CuentaBancaria): void {
    const cuentas = this.obtenerTodas();

    const nuevas = cuentas.map((cuenta) =>
      cuenta.numeroCuenta === cuentaActualizada.numeroCuenta ? cuentaActualizada : cuenta
    );

    this.guardarTodas(nuevas);
  }
}
