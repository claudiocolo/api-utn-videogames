# API REST de Videojuegos

## Descripción del proyecto

Este proyecto consiste en el desarrollo de una API REST para gestionar un catálogo de videojuegos, utilizando **Node.js, Express y MongoDB**.

La API permite realizar operaciones CRUD (crear, consultar, modificar y eliminar videojuegos), además de registrar usuarios e iniciar sesión mediante autenticación con JWT.

Las rutas de videojuegos están protegidas mediante un sistema de autenticación: para acceder a ellas es necesario iniciar sesión y enviar un token válido.

El proyecto fue desarrollado como Trabajo Práctico Integrador del curso de Programación Web de la UTN.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** framework utilizado para crear el servidor y definir las rutas de la API.
- **MongoDB:** base de datos NoSQL utilizada para almacenar videojuegos y usuarios.
- **Mongoose:** herramienta que permite conectar Node.js con MongoDB y definir modelos y esquemas.
- **bcryptjs:** biblioteca utilizada para encriptar las contraseñas de los usuarios.
- **jsonwebtoken (JWT):** utilizado para generar y verificar tokens de autenticación.
- **dotenv:** permite utilizar variables de entorno para configurar la aplicación.
- **Bruno:** herramienta utilizada para realizar pruebas de los endpoints.

## Estructura del proyecto

```text
api-utn-videogames/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── videogame.controller.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Videogame.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── videogame.routes.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Organización de las carpetas

- **config:** contiene la configuración y conexión con MongoDB.
- **controllers:** contiene la lógica de cada operación de la API. Se encarga de procesar las solicitudes, interactuar con los modelos y devolver las respuestas.
- **middleware:** contiene funciones que se ejecutan antes de llegar a determinadas rutas. En este proyecto se utiliza para verificar los tokens JWT.
- **models:** contiene los esquemas y modelos de Mongoose que representan los videojuegos y los usuarios en la base de datos.
- **routes:** define los endpoints y los conecta con las funciones correspondientes de los controllers.
- **app.js:** configura Express, los middlewares y las rutas principales.
- **server.js:** carga las variables de entorno, conecta con MongoDB e inicia el servidor.

## Instalación y configuración

### 1. Requisitos previos

Para ejecutar el proyecto es necesario tener instalado:

- Node.js.
- npm (se instala junto con Node.js).
- MongoDB Community Server, ejecutándose localmente.

Se puede utilizar MongoDB Compass para visualizar y administrar las bases de datos.

### 2. Clonar el repositorio

```bash
git clone https://github.com/claudiocolo/api-utn-videogames.git
```

Ingresar a la carpeta del proyecto:

```bash
cd api-utn-videogames
```

### 3. Instalar las dependencias

Ejecutar:

```bash
npm install
```

Este comando instala las dependencias necesarias definidas en `package.json`.

### 4. Configurar las variables de entorno

Crear un archivo llamado `.env` en la raíz del proyecto.

Se puede utilizar `.env.example` como referencia.

Contenido del archivo:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/api_videogames
JWT_SECRET=coloca_una_clave_secreta_propia
```

Descripción de las variables:

- `PORT`: puerto en el que se ejecutará el servidor.
- `MONGO_URI`: dirección de conexión a MongoDB y nombre de la base de datos.
- `JWT_SECRET`: clave secreta utilizada para firmar y verificar los tokens JWT.

**Importante:** el archivo `.env` contiene información de configuración privada y no debe subirse al repositorio. Por eso está incluido en `.gitignore`.

### 5. Iniciar el servidor

Para ejecutar el proyecto en modo desarrollo:

```bash
npm run dev
```

Si la conexión se realiza correctamente, aparecerán mensajes similares a los siguientes:

```text
MongoDB conectado con exito
Servidor funcionando en http://localhost:3000
```

La API estará disponible en:

```text
http://localhost:3000
```

## Endpoints de la API

La API cuenta con dos grupos de rutas:

- Autenticación: `/api/auth`
- Videojuegos: `/api/videogames`

### 1. Ruta principal

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Comprueba que la API esté funcionando. |

Respuesta esperada:

```json
{
  "message": "API UTN VIDEOGAMES funcionando"
}
```

### 2. Autenticación de usuarios

Estas rutas permiten registrar usuarios e iniciar sesión.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/auth` | Comprueba que las rutas de autenticación funcionen. |
| POST | `/api/auth/register` | Registra un usuario nuevo. |
| POST | `/api/auth/login` | Inicia sesión y genera un token JWT. |

#### Registro de usuario

**POST** `/api/auth/register`

Body (JSON):

```json
{
  "username": "usuario",
  "email": "usuario@gmail.com",
  "password": "123456"
}
```

El sistema verifica que los campos estén completos, comprueba el formato del email y exige una contraseña de al menos seis caracteres.

Antes de guardar al usuario, la contraseña se encripta utilizando bcryptjs. La contraseña original nunca se devuelve en la respuesta.

Si el registro es correcto, devuelve el estado `201 Created`.

#### Inicio de sesión

**POST** `/api/auth/login`

Body (JSON):

```json
{
  "email": "usuario@gmail.com",
  "password": "123456"
}
```

El sistema busca al usuario por su email y compara la contraseña ingresada con la contraseña encriptada almacenada en MongoDB.

Si las credenciales son correctas, genera un token JWT con una duración de una hora.

La respuesta incluye el token, que deberá utilizarse para acceder a las rutas protegidas.

### 3. Gestión de videojuegos

Todas las rutas de videojuegos requieren autenticación mediante JWT.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/videogames` | Obtiene todos los videojuegos. |
| POST | `/api/videogames` | Registra un videojuego nuevo. |
| PUT | `/api/videogames/:id` | Modifica un videojuego existente. |
| DELETE | `/api/videogames/:id` | Elimina un videojuego. |

Los videojuegos cuentan con los siguientes campos:

- `title`: título del videojuego.
- `genre`: género del videojuego.
- `platform`: plataforma en la que está disponible.

Todos los campos son obligatorios.

#### Obtener videojuegos

**GET** `/api/videogames`

Devuelve la lista de videojuegos almacenados en MongoDB.

#### Crear un videojuego

**POST** `/api/videogames`

Body (JSON):

```json
{
  "title": "Elden Ring",
  "genre": "RPG",
  "platform": "PC"
}
```

Si el videojuego se registra correctamente, devuelve `201 Created`.

No se permite registrar dos videojuegos con el mismo título y plataforma. Esta restricción se controla mediante un índice único compuesto en MongoDB.

#### Modificar un videojuego

**PUT** `/api/videogames/:id`

El identificador debe reemplazarse por el `_id` del videojuego que se desea modificar.

Body (JSON):

```json
{
  "title": "Elden Ring",
  "genre": "RPG",
  "platform": "PlayStation"
}
```

Si la modificación es correcta, devuelve el videojuego actualizado.

También se comprueba que el ID tenga un formato válido y que no se genere un registro duplicado.

#### Eliminar un videojuego

**DELETE** `/api/videogames/:id`

El identificador debe reemplazarse por el `_id` del videojuego que se desea eliminar.

Si se elimina correctamente, devuelve un mensaje de confirmación.

## Autenticación y protección de rutas

La API utiliza JSON Web Tokens (JWT) para proteger el acceso a las operaciones de videojuegos.

El funcionamiento es el siguiente:

1. El usuario se registra mediante `/api/auth/register`.
2. Inicia sesión mediante `/api/auth/login`.
3. Si las credenciales son correctas, recibe un token JWT.
4. Para acceder a las rutas de videojuegos, debe enviar ese token en el encabezado HTTP `Authorization`.

El formato requerido es:

```text
Authorization: Bearer TOKEN
```

El middleware `verifyToken` se encarga de comprobar que el token exista, sea válido y no haya expirado.

Si el token no se proporciona o es inválido, la API devuelve un error `401 Unauthorized`.

Los tokens tienen una duración de una hora. Cuando expiran, es necesario iniciar sesión nuevamente para obtener otro.

## Validaciones y manejo de errores

El proyecto incorpora diferentes controles para evitar operaciones incorrectas:

- Verificación de campos obligatorios.
- Validación del formato del email.
- Control de longitud mínima de contraseña.
- Verificación de emails duplicados al registrar usuarios.
- Encriptación de contraseñas.
- Validación del formato de los IDs de MongoDB.
- Verificación de existencia de videojuegos antes de modificarlos o eliminarlos.
- Prevención de videojuegos duplicados por título y plataforma.
- Verificación de autenticación mediante JWT.
- Manejo de rutas inexistentes mediante una respuesta `404 Not Found`.

Algunos de los códigos HTTP utilizados son:

| Código | Significado |
|---|---|
| 200 | Operación realizada correctamente. |
| 201 | Recurso creado correctamente. |
| 400 | Solicitud incorrecta o datos inválidos. |
| 401 | Falta de autenticación o token inválido. |
| 404 | Recurso o ruta no encontrada. |
| 409 | Conflicto por un registro duplicado. |
| 500 | Error interno del servidor. |

## Pruebas

Los endpoints fueron probados utilizando **Bruno**, enviando solicitudes HTTP y verificando las respuestas de la API.

También se utilizó **MongoDB Compass** para comprobar la conexión con la base de datos y visualizar los documentos almacenados.

Se probaron las operaciones CRUD, el registro de usuarios, el inicio de sesión, la generación de tokens JWT y la protección de las rutas.

## Autor

Proyecto desarrollado como Trabajo Práctico Integrador del curso de Desarrollo Web Full Stack de la UTN.

Repositorio: https://github.com/claudiocolo/api-utn-videogames
