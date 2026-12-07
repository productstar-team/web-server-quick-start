var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var swaggerUi = require("swagger-ui-express");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var urlRouter = require("./routes/urlRoutes");

var app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/api/urls", urlRouter);

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "URL API",
    version: "1.0.0",
    description: "API для управления массивом URL",
  },
  servers: [
    {
      url: "http://localhost:3000",
    },
  ],
  paths: {
    "/api/urls": {
      get: {
        summary: "Получить список URL",
        responses: {
          200: {
            description: "Список URL успешно получен",
          },
        },
      },
      post: {
        summary: "Добавить новый URL",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  url: {
                    type: "string",
                    example: "https://example.com",
                  },
                },
                required: ["url"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "URL успешно создан",
          },
        },
      },
    },
    "/api/urls/combined": {
      get: {
        summary: "Получить объединённые данные из внешних API",
        responses: {
          200: {
            description: "Данные успешно получены и объединены",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
          },
          400: {
            description: "Список URL пуст",
          },
          500: {
            description: "Ошибка при получении данных из внешних API",
          },
        },
      },
    },
    "/api/urls/{id}": {
      put: {
        summary: "Обновить URL",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  url: {
                    type: "string",
                    example: "https://youtube.com",
                  },
                },
                required: ["url"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "URL успешно обновлён",
          },
        },
      },
      delete: {
        summary: "Удалить URL",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          200: {
            description: "URL успешно удалён",
          },
        },
      },
    },
  },
};

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

module.exports = app;
