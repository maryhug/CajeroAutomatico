export interface ICuentaBancaria {
  readonly numeroCuenta: string;
  readonly titular: string;
  readonly documentoTitular: string;
  consultarSaldo(): number;
  depositar(monto: number): void;
  retirar(monto: number): void;
}

export class CuentaBancaria implements ICuentaBancaria {
  private saldo: number;

  constructor(
    public readonly numeroCuenta: string,
    public readonly titular: string,
    public readonly documentoTitular: string,
    saldoInicial: number
  ) {
    if (saldoInicial < 0) {
      throw new Error("El saldo inicial no puede ser negativo.");
    }
    this.saldo = saldoInicial;
  }

  consultarSaldo(): number {
    return this.saldo;
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      throw new Error("El monto a depositar debe ser mayor a cero.");
    }
    this.saldo += monto;
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      throw new Error("El monto a retirar debe ser mayor a cero.");
    }
    if (monto > this.saldo) {
      throw new Error(`Fondos insuficientes. Saldo disponible: $${this.saldo.toFixed(2)}`);
    }
    this.saldo -= monto;
  }
}
