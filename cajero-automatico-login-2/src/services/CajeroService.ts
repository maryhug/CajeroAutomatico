import { CuentaBancaria } from "../models/CuentaBancaria";
import { CuentaRepository } from "../repositories/CuentaRepository";
import { validarPositivo, verificarFondos } from "../utils/validaciones";

export type ResultadoOperacion = {
  exito: boolean;
  mensaje: string;
  saldoActual?: number;
};

export class CajeroService {
  private fondosCajero: number;

  constructor(
    fondosIniciales: number,
    private readonly cuentaRepo: CuentaRepository
  ) {
    if (fondosIniciales < 0) {
      throw new Error("Los fondos del cajero no pueden ser negativos.");
    }
    this.fondosCajero = fondosIniciales;
  }

  consultarSaldo(): number {
    return this.fondosCajero;
  }

  obtenerCuentaDelUsuario(numeroCuenta: string): CuentaBancaria {
    const cuenta = this.cuentaRepo.buscarPorNumero(numeroCuenta);

    if (!cuenta) {
      throw new Error("La cuenta asociada al usuario no existe.");
    }

    return cuenta;
  }

  consultarSaldoCuenta(numeroCuenta: string): ResultadoOperacion {
    try {
      const cuenta = this.obtenerCuentaDelUsuario(numeroCuenta);

      return {
        exito: true,
        mensaje: `Saldo disponible de ${cuenta.titular}.`,
        saldoActual: cuenta.consultarSaldo()
      };
    } catch (error) {
      return {
        exito: false,
        mensaje: (error as Error).message
      };
    }
  }

  depositar(numeroCuenta: string, monto: number): ResultadoOperacion {
    try {
      validarPositivo(monto, "monto a depositar");

      const cuenta = this.obtenerCuentaDelUsuario(numeroCuenta);
      cuenta.depositar(monto);
      this.cuentaRepo.actualizar(cuenta);

      return {
        exito: true,
        mensaje: `Depósito exitoso de $${monto.toFixed(2)}.`,
        saldoActual: cuenta.consultarSaldo()
      };
    } catch (error) {
      return {
        exito: false,
        mensaje: (error as Error).message
      };
    }
  }

  retirar(numeroCuenta: string, monto: number): ResultadoOperacion {
    try {
      validarPositivo(monto, "monto a retirar");

      const cuenta = this.obtenerCuentaDelUsuario(numeroCuenta);

      if (!verificarFondos(this, monto)) {
        return {
          exito: false,
          mensaje: `El cajero no tiene efectivo suficiente. Disponible: $${this.fondosCajero.toFixed(2)}`
        };
      }

      cuenta.retirar(monto);
      this.fondosCajero -= monto;
      this.cuentaRepo.actualizar(cuenta);

      return {
        exito: true,
        mensaje: `Retiro exitoso de $${monto.toFixed(2)}.`,
        saldoActual: cuenta.consultarSaldo()
      };
    } catch (error) {
      return {
        exito: false,
        mensaje: (error as Error).message
      };
    }
  }
}
