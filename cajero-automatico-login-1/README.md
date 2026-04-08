# Sistema de Cajero Automático con Login

Proyecto de taller en TypeScript con POO, arquitectura por capas, genéricos, manejo de errores y login básico.

## Estructura

```txt
cajero-automatico-login/
├── src/
│   ├── models/
│   ├── repositories/
│   ├── services/
│   ├── utils/
│   ├── index.ts
│   └── hash-demo.ts
├── data/
│   ├── usuarios.json
│   └── cuentas.json
├── package.json
└── tsconfig.json
```

## Qué mejoró

- Ya no hay operaciones sobre cuentas quemadas en `index.ts`.
- Ahora existe un login por documento y contraseña.
- Las contraseñas se guardan como hash.
- Los datos de usuarios y cuentas viven en archivos JSON.
- La lógica sigue separada en capas.

## Ejecutar

```bash
npm install
npm run dev
```

## Usuarios de prueba

- Documento: `123456789` | Clave: `ana123`
- Documento: `987654321` | Clave: `luis123`

## Notas

- El proyecto usa `strict: true`.
- Incluye una función genérica con `<T extends number>`.
- Incluye búsqueda genérica con `<T, K extends keyof T>`.
- Incluye validación estructural con `<T extends { consultarSaldo(): number }>`.
