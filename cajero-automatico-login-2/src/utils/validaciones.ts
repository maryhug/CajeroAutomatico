export function validarPositivo<T extends number>(valor: T, campo: string): void {
  if (valor <= 0) {
    throw new Error(`"${campo}" debe ser mayor a cero. Recibido: ${valor}`);
  }
}

export function buscarPorPropiedad<T, K extends keyof T>(
  lista: T[],
  propiedad: K,
  valor: T[K]
): T | undefined {
  return lista.find((item) => item[propiedad] === valor);
}

export function verificarFondos<T extends { consultarSaldo: () => number }>(
  entidad: T,
  monto: number
): boolean {
  return entidad.consultarSaldo() >= monto;
}
