# Matrix Calculate API (Node JS)

## Descripción
Esta API recibe matrices para realizar cálculos estadísticos. 
También procesa los resultados de la factorización QR generados por la API en Go y calcula estadísticas adicionales sobre las matrices recibidas.

## Tecnologías

- Node +26
- express +5
- Docker

## Arquitectura

La aplicación sigue una separación simple por responsabilidades:
src/
├── auth/             # Autenticacion y autorización de usuarios
│   ├── auth.controller.ts # Controlador que maneja la petición HTTP
│   ├── auth.middleware.ts # Middleware para validar JWT en las rutas protegidas
│   └── routes.module.ts       # Definición de rutas específicas del módulo
├── common/             # Utilidades compartidas en toda la aplicación
│   ├── custom-error.ts # Manejo centralizado de errores personalizados
│   └── index.ts        # Archivos de barril (Barrel files) para exportaciones
├── config/             # Configuración de variables de entorno y adaptadores externos
│   └── plugins/
│       ├── envs.ts     # Validación y carga de variables de entorno (.env)
│       └── index.ts
├── presentation/       # Capa de presentación (Infraestructura HTTP)
│   ├── routes.ts       # Enrutador principal que unifica los módulos
│   └── server.ts       # Configuración e inicialización del servidor Express
├── statistics/         # Módulo de dominio: Lógica y rutas de estadísticas
│   ├── calculate.dto.ts       # Data Transfer Object: Validación de la matriz de entrada
│   ├── calculate-qr.dto.ts    # Validación de matrices Q y R provenientes de QR
│   ├── Routes.module.ts       # Definición de rutas específicas del módulo
│   ├── statistics.controller.ts # Controlador que maneja la petición HTTP
│   └── index.ts
└── app.ts              # Punto de entrada de la aplicación

## Variables de entorno

```env
PORT=8080
JWT_SEED=
```

## Ejecutar

```bash
npm install
```
```bash
npm run dev
```

## Compilar

```bash
npm run build
```


---
## Endpoint

### POST /api/auth/generate-token
Genera un token JWT para un usuario dado.
### Response

```json
{
  "token": ""
}
```

### POST /api/statistics
Calcula estadisticas segun la matriz
Necesita un Bearer Token válido en el encabezado de autorización.

### Request

```json
{
  "matrix": [
    [7, 4, 1],
    [8, 5, 2],
    [ 9, 6, 3]
]
}
```

### Response

```json
{
    "sum": 45,
    "average": 5,
    "max": 9,
    "min": 1
}
```

### POST /api/statistics/qr

Recibe las matrices resultantes de la factorización QR realizada por la API en Go y calcula estadísticas adicionales sobre los valores obtenidos.
Necesita un Bearer Token válido en el encabezado de autorización.
Operaciones realizadas:

- Valor máximo encontrado.
- Valor mínimo encontrado.
- Promedio de todos los valores.
- Suma total.
- Verificación si alguna matriz es diagonal.

### Request

```json
{
  "q": [
    [
      -0.16903085094570325,
      0.8970852271450604
    ],
    [
      -0.50709255283711,
      0.2760262237369414
    ],
    [
      -0.8451542547285166,
      -0.34503277967117696
    ]
  ],
  "r": [
    [
      -5.916079783099615,
      -7.437357441610946
    ],
    [
      0,
      0.8280786712108259
    ]
  ]
}
```
### Response
```json
{
  "sum": -13.176,
  "average": -0.732,
  "max": 0.897,
  "min": -7.437,
  "diagonal": false
}
```

### Respuestas

| Código | Descripción |
|---------|-------------|
| 200 | Calculos hechos correctamente. |
| 400 | Error al procesar el cuerpo de la solicitud. |