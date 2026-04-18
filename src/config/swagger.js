const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API de Usuarios, Productos y Cotizaciones",
      version: "1.0.0",
      description:
        "Documentacion Swagger para la API REST con autenticacion JWT y CRUD de productos y cotizaciones.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        RegisterInput: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: {
              type: "string",
              example: "Shenick",
            },
            email: {
              type: "string",
              format: "email",
              example: "shenick@example.com",
            },
            password: {
              type: "string",
              example: "123456",
            },
          },
        },
        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "shenick@example.com",
            },
            password: {
              type: "string",
              example: "123456",
            },
          },
        },
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "68017f0a1e3b7cf2c4d7c001",
            },
            name: {
              type: "string",
              example: "Shenick",
            },
            email: {
              type: "string",
              format: "email",
              example: "shenick@example.com",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Inicio de sesion exitoso.",
            },
            user: {
              $ref: "#/components/schemas/User",
            },
            token: {
              type: "string",
              example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example",
            },
          },
        },
        ProfileResponse: {
          type: "object",
          properties: {
            user: {
              $ref: "#/components/schemas/User",
            },
          },
        },
        ProductInput: {
          type: "object",
          required: ["name", "price"],
          properties: {
            name: {
              type: "string",
              example: "Laptop",
            },
            description: {
              type: "string",
              example: "Equipo de trabajo",
            },
            price: {
              type: "number",
              example: 15000,
            },
            stock: {
              type: "number",
              example: 3,
            },
          },
        },
        Product: {
          allOf: [
            {
              $ref: "#/components/schemas/ProductInput",
            },
            {
              type: "object",
              properties: {
                _id: {
                  type: "string",
                  example: "68017f0a1e3b7cf2c4d7c999",
                },
                owner: {
                  type: "string",
                  example: "68017f0a1e3b7cf2c4d7c001",
                },
                createdAt: {
                  type: "string",
                  format: "date-time",
                },
                updatedAt: {
                  type: "string",
                  format: "date-time",
                },
              },
            },
          ],
        },
        ProductResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Producto creado correctamente.",
            },
            product: {
              $ref: "#/components/schemas/Product",
            },
          },
        },
        ProductsResponse: {
          type: "object",
          properties: {
            products: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Product",
              },
            },
          },
        },
        QuoteItemInput: {
          type: "object",
          required: ["name", "quantity", "unitPrice"],
          properties: {
            product: {
              type: "string",
              example: "68017f0a1e3b7cf2c4d7c999",
            },
            name: {
              type: "string",
              example: "Laptop Lenovo ThinkPad",
            },
            quantity: {
              type: "number",
              example: 2,
            },
            unitPrice: {
              type: "number",
              example: 15000,
            },
          },
        },
        QuoteInput: {
          type: "object",
          required: ["customerName", "items"],
          properties: {
            customerName: {
              type: "string",
              example: "Empresa Demo SA de CV",
            },
            customerEmail: {
              type: "string",
              format: "email",
              example: "compras@empresa-demo.com",
            },
            description: {
              type: "string",
              example: "Cotizacion de equipo de computo",
            },
            status: {
              type: "string",
              enum: ["draft", "sent", "approved", "rejected"],
              example: "draft",
            },
            notes: {
              type: "string",
              example: "Vigencia de 15 dias.",
            },
            items: {
              type: "array",
              items: {
                $ref: "#/components/schemas/QuoteItemInput",
              },
            },
          },
        },
        QuoteItem: {
          allOf: [
            {
              $ref: "#/components/schemas/QuoteItemInput",
            },
            {
              type: "object",
              properties: {
                subtotal: {
                  type: "number",
                  example: 30000,
                },
              },
            },
          ],
        },
        Quote: {
          allOf: [
            {
              $ref: "#/components/schemas/QuoteInput",
            },
            {
              type: "object",
              properties: {
                _id: {
                  type: "string",
                  example: "68017f0a1e3b7cf2c4d7d111",
                },
                items: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/QuoteItem",
                  },
                },
                total: {
                  type: "number",
                  example: 30000,
                },
                owner: {
                  type: "string",
                  example: "68017f0a1e3b7cf2c4d7c001",
                },
                createdAt: {
                  type: "string",
                  format: "date-time",
                },
                updatedAt: {
                  type: "string",
                  format: "date-time",
                },
              },
            },
          ],
        },
        QuoteResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Cotizacion creada correctamente.",
            },
            quote: {
              $ref: "#/components/schemas/Quote",
            },
          },
        },
        QuotesResponse: {
          type: "object",
          properties: {
            quotes: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Quote",
              },
            },
          },
        },
        MessageResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Operacion realizada correctamente.",
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Error interno del servidor.",
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJSDoc(options);
