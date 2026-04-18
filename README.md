# API de Usuarios y Productos

Aplicacion backend con `Node.js`, `Express`, `MongoDB` y `JWT` para:

- Registrar usuarios
- Iniciar sesion
- Consultar el perfil autenticado
- Crear, listar, actualizar y eliminar productos
- Crear, listar, actualizar y eliminar cotizaciones
- Consultar y probar la API desde Swagger

## Requisitos

- Node.js 18 o superior
- Una base de datos en MongoDB Atlas o local

## Instalacion

```bash
npm install
```

## Variables de entorno

Usa este archivo `.env`:

```env
PORT=3000
MONGODB_URI=mongodb+srv://shenickguzman_db_user:root@cluster0.nuhztji.mongodb.net
MONGODB_DB_NAME=user_system
JWT_SECRET=super_secret_jwt_key_change_me
JWT_EXPIRES_IN=1d
```

## Ejecutar el proyecto

```bash
npm run dev
```

o

```bash
npm start
```

## Swagger

Con el servidor encendido, la documentacion interactiva queda disponible en:

```bash
http://localhost:3000/api/docs
```

Desde ahi puedes:

- Ver todos los endpoints
- Probar peticiones directamente
- Autorizarte con `Bearer JWT` usando el boton `Authorize`

## Endpoints

### Autenticacion

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

Ejemplo de registro:

```json
{
  "name": "Shenick",
  "email": "shenick@example.com",
  "password": "123456"
}
```

Ejemplo de login:

```json
{
  "email": "shenick@example.com",
  "password": "123456"
}
```

### Productos

Todas las rutas de productos requieren token `Bearer`.

- `POST /api/products`
- `GET /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

Ejemplo de producto:

```json
{
  "name": "Laptop",
  "description": "Equipo de trabajo",
  "price": 15000,
  "stock": 3
}
```

### Cotizaciones

Todas las rutas de cotizaciones requieren token `Bearer`.

- `POST /api/quotes`
- `GET /api/quotes`
- `GET /api/quotes/:id`
- `PUT /api/quotes/:id`
- `DELETE /api/quotes/:id`

Ejemplo de cotizacion:

```json
{
  "customerName": "Empresa Demo SA de CV",
  "customerEmail": "compras@empresa-demo.com",
  "description": "Cotizacion de equipo de computo",
  "status": "draft",
  "notes": "Vigencia de 15 dias.",
  "items": [
    {
      "name": "Laptop Lenovo ThinkPad",
      "quantity": 2,
      "unitPrice": 15000
    },
    {
      "name": "Mouse inalambrico",
      "quantity": 2,
      "unitPrice": 350
    }
  ]
}
```

## Header de autenticacion

```http
Authorization: Bearer TU_TOKEN
```
