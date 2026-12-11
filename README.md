# sap-mathilde

API en [NestJS](https://nestjs.com) con [Prisma](https://www.prisma.io) sobre PostgreSQL (Supabase).

## Requisitos

- Node.js 18 o superior (probado con v18.20.8)
- npm
- Una base de datos PostgreSQL (el proyecto usa Supabase)

## Dependencias

### Producción

| Paquete | Versión | Uso |
| --- | --- | --- |
| `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express` | ^10.0.0 | Framework NestJS sobre Express |
| `@prisma/client` | ^6.19.3 | Cliente de base de datos generado por Prisma |
| `class-validator` | ^0.15.1 | Decoradores de validación de los DTOs |
| `class-transformer` | ^0.5.1 | Transformación de objetos para los DTOs |
| `reflect-metadata` | ^0.2.0 | Metadatos de decoradores que necesita NestJS |
| `rxjs` | ^7.8.1 | Dependencia de NestJS |

### Desarrollo

| Paquete | Versión | Uso |
| --- | --- | --- |
| `prisma` | ^6.19.3 | CLI de Prisma: migraciones y generación del cliente |
| `@nestjs/cli`, `@nestjs/schematics` | ^10.0.0 | CLI de NestJS (`nest build`, `nest start`) |
| `typescript`, `ts-node`, `ts-loader`, `tsconfig-paths` | ^5.1.3 y otras | Compilación de TypeScript |
| `eslint`, `prettier` y sus plugins | ^8.0.0 / ^3.0.0 | Lint y formato |
| `jest`, `ts-jest`, `supertest`, `@nestjs/testing` | ^29.5.0 y otras | Pruebas unitarias y e2e |

`prisma.config.ts` importa `dotenv`, que hoy solo está instalado como dependencia transitiva de `prisma`. Para no depender de eso, puedes instalarlo de forma explícita con `npm install -D dotenv`.

## Configuración

Crea un archivo `.env` en la raíz con estas variables:

```env
# Conexión a Postgres por el pooler en modo transacción (la usa la app)
DATABASE_URL="postgresql://USUARIO:CONTRASEÑA@HOST:6543/postgres?pgbouncer=true"

# Conexión a Postgres por el pooler en modo sesión (la usan las migraciones)
DIRECT_URL="postgresql://USUARIO:CONTRASEÑA@HOST:5432/postgres"

# Puerto de la app (obligatorio)
PORT=3000
```

No subas el archivo `.env` al repositorio.

## Instalación

```bash
npm install
npx prisma migrate deploy   # aplica las migraciones de prisma/migrations
npx prisma generate         # genera el cliente de Prisma
```

## Ejecutar el proyecto

```bash
# desarrollo
npm run start

# desarrollo con recarga automática
npm run start:dev

# producción
npm run build
node dist/src/main
```

El script `npm run start:prod` apunta a `dist/main`, pero la compilación deja el archivo en `dist/src/main.js`. Por eso no funciona tal como está y hay que usar `node dist/src/main`.

La app escucha en el puerto definido en `PORT`, por ejemplo `http://localhost:3000`. Si `PORT` no está definido, Node abre un puerto aleatorio.

## Endpoints

### `GET /spacelist`

Devuelve los spaces de un cliente, un portal y un ambiente.

| Parámetro | Descripción |
| --- | --- |
| `client` | Nombre del cliente (`client.name`) |
| `portal` | Nombre del portal (`portal.name`) |
| `environment` | Nombre del ambiente (`environment.name`) |

Ejemplo:

```bash
curl "http://localhost:3000/spacelist?environment=dev&client=colsubsidio&portal=PTV"
```

```json
[
  {
    "id": "mth_tienda__banner-hero",
    "defaultPlacement": 3545,
    "placements": [{ "state": 1, "code": 3545 }]
  }
]
```

Si falta un parámetro, ese filtro no se aplica, porque `main.ts` no registra un `ValidationPipe`.

## Base de datos

El esquema está en `prisma/schema.prisma` y las migraciones en `prisma/migrations`.

```bash
# crear una migración nueva después de cambiar el esquema
npx prisma migrate dev --name nombre_del_cambio

# ver el estado de las migraciones
npx prisma migrate status
```

## Lint, formato y pruebas

```bash
npm run lint       # ESLint con --fix
npm run format     # Prettier
npm run test       # pruebas unitarias
npm run test:e2e   # pruebas e2e
npm run test:cov   # cobertura
```
