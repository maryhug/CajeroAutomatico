import { AuthService } from "./services/AuthService";
import { CajeroService } from "./services/CajeroService";
import { CuentaRepository } from "./repositories/CuentaRepository";
import { UsuarioRepository } from "./repositories/UsuarioRepository";
import { preguntar } from "./utils/prompt";

async function main(): Promise<void> {
  const usuarioRepo = new UsuarioRepository();
  const cuentaRepo = new CuentaRepository();

  const authService = new AuthService(usuarioRepo);
  const cajeroService = new CajeroService(50000, cuentaRepo);

  console.log("══════════════════════════════════════");
  console.log("  CAJERO AUTOMÁTICO — LOGIN SEGURO");
  console.log("══════════════════════════════════════");
  console.log("Usuarios de prueba:");
  console.log("- Documento: 123456789 | Clave: ana123");
  console.log("- Documento: 987654321 | Clave: luis123");

  try {
    const documento = await preguntar("\nDocumento: ");
    const password = await preguntar("Contraseña: ");

    const usuario = await authService.login(documento, password);

    console.log(`\n✅ Bienvenido, ${usuario.nombre}`);
    console.log(`Cuenta asociada: ${usuario.numeroCuenta}`);

    let salir = false;

    while (!salir) {
      console.log("\nSeleccione una opción:");
      console.log("1. Consultar saldo");
      console.log("2. Depositar dinero");
      console.log("3. Retirar dinero");
      console.log("4. Salir");

      const opcion = await preguntar("> ");

      switch (opcion) {
        case "1": {
          const resultado = cajeroService.consultarSaldoCuenta(usuario.numeroCuenta);
          console.log(resultado.mensaje);
          if (resultado.saldoActual !== undefined) {
            console.log(`Saldo actual: $${resultado.saldoActual.toFixed(2)}`);
          }
          break;
        }
        case "2": {
          const monto = Number(await preguntar("Monto a depositar: "));
          const resultado = cajeroService.depositar(usuario.numeroCuenta, monto);
          console.log(resultado.mensaje);
          if (resultado.saldoActual !== undefined) {
            console.log(`Saldo actual: $${resultado.saldoActual.toFixed(2)}`);
          }
          break;
        }
        case "3": {
          const monto = Number(await preguntar("Monto a retirar: "));
          const resultado = cajeroService.retirar(usuario.numeroCuenta, monto);
          console.log(resultado.mensaje);
          if (resultado.saldoActual !== undefined) {
            console.log(`Saldo actual: $${resultado.saldoActual.toFixed(2)}`);
          }
          break;
        }
        case "4":
          salir = true;
          console.log("Sesión finalizada.");
          break;
        default:
          console.log("Opción inválida.");
      }
    }
  } catch (error) {
    console.log(`❌ ${(error as Error).message}`);
  }
}

void main();
