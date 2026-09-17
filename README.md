# Hospital Dr. Raúl Hernández — Sitio Web

Sitio web institucional del Hospital Dr. Raúl Hernández, ubicado en León, Guanajuato, México.

El proyecto está construido con Laravel 12 como backend y Vue 3 como frontend SPA, utilizando Vue Router para el enrutamiento del cliente y Vite para la compilación de assets. El proyecto también contiene un microservicio independiente desarrollado con Node.js y Express para el directorio médico y operaciones relacionadas.

Sitio en producción:

https://hospitalhdr.com

## Arquitectura

El proyecto está compuesto por dos aplicaciones principales.

### Aplicación principal

La aplicación ubicada en la raíz del repositorio utiliza:

* Laravel 12
* PHP 8.2+
* Vue 3
* Vue Router
* Vite
* Tailwind CSS 4
* MySQL

Laravel funciona como backend y punto de entrada HTTP, mientras Vue Router administra la navegación de la SPA.

El flujo general es:

```text
Navegador
    │
    ▼
Hostinger
    │
    ▼
public_html/
    │
    ├── .htaccess
    └── index.php
            │
            ▼
laravel_HospitalDR/
    │
    ├── bootstrap/
    ├── vendor/
    ├── resources/
    └── routes/
            │
            ▼
resources/views/home/index.blade.php
            │
            ▼
Vue 3
            │
            ▼
Vue Router
```

Laravel utiliza una ruta comodín que entrega la vista principal de la SPA:

```php
Route::get('/{any?}', function () {
    return view('home.index');
})->where('any', '.*');
```

El enrutamiento posterior se realiza mediante Vue Router en modo `createWebHistory`.

### API REST

El directorio `api/` contiene un microservicio independiente desarrollado con Node.js y Express.

Su arquitectura utiliza:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
MySQL
```

La API utiliza JWT para autenticación y HATEOAS para determinadas respuestas.

La API se ejecuta y despliega de forma independiente de la aplicación Laravel.

## Stack tecnológico

### Backend

* PHP ^8.2
* Laravel Framework ^12.0
* Composer
* MySQL
* Laravel Vite Plugin ^2.0

### Frontend

* Vue ^3.5.29
* Vue Router ^5.1.0
* Vite ^7.0.7
* Tailwind CSS ^4.3.0
* `@tailwindcss/vite`
* Axios

Vite utiliza como entradas:

```text
resources/css/app.css
resources/js/app.js
```

El build de producción se genera en:

```text
public/build/
```

El manifiesto de Vite se genera como:

```text
public/build/manifest.json
```

El uso de un manifest permite que Laravel/Vite resuelva los assets compilados de producción. Esta integración corresponde al funcionamiento estándar del plugin de Laravel para Vite.

### API

* Node.js
* Express
* MySQL2
* JSON Web Tokens
* bcryptjs
* CORS
* dotenv
* Nodemon

### Infraestructura

El proyecto también contiene configuración para desarrollo mediante:

* Docker
* Docker Compose
* PHP-FPM
* Node.js
* MySQL
* phpMyAdmin

## Estructura principal

```text
HospitalHDR/
│
├── api/
│   └── src/
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       ├── routes/
│       ├── middleware/
│       ├── database/
│       └── utils/
│
├── app/
│   ├── Console/
│   ├── Http/
│   ├── Models/
│   └── Providers/
│
├── bootstrap/
│
├── config/
│
├── database/
│   ├── migrations/
│   ├── factories/
│   └── seeders/
│
├── public/
│   ├── build/
│   ├── icons/
│   ├── images/
│   ├── video/
│   ├── index.php
│   └── .htaccess
│
├── resources/
│   ├── css/
│   ├── fonts/
│   ├── js/
│   └── views/
│
├── routes/
│
├── storage/
│
├── tests/
│
├── artisan
├── composer.json
├── composer.lock
├── package.json
├── package-lock.json
├── vite.config.js
├── Dockerfile
└── docker-compose.yml
```

## Frontend y rutas

Las principales rutas de la aplicación son:

| Ruta                       | Descripción                    |
| -------------------------- | ------------------------------ |
| `/`                        | Página principal               |
| `/quienes-somos`           | Información institucional      |
| `/servicios`               | Servicios y estudios           |
| `/directorio-medico`       | Directorio médico              |
| `/directorio-medico/:slug` | Página individual de un médico |

Vue Router utiliza HTML5 History mediante `createWebHistory`.

Debido a esto, el servidor debe redirigir las solicitudes que no correspondan a archivos físicos hacia `index.php`.

El archivo:

```text
public/.htaccess
```

contiene las reglas necesarias para este comportamiento.

## Directorio médico

El directorio médico constituye una de las funcionalidades principales del sitio.

Los datos utilizados por el frontend se encuentran principalmente en:

```text
resources/js/data/doctores.js
```

El estado relacionado con navegación y filtros se gestiona mediante:

```text
resources/js/data/directorioState.js
```

Las vistas principales son:

```text
DirectorioMedico.vue
ListaMedicos.vue
Medicos.vue
```

Las páginas individuales utilizan URLs del tipo:

```text
/directorio-medico/nombre-del-medico
```

## API REST

La API se encuentra en:

```text
api/
```

Los endpoints principales se encuentran bajo:

```text
/api/auth
/api/doctores
```

La API utiliza autenticación JWT en las rutas protegidas.

Para ejecutar la API durante desarrollo:

```bash
cd api
npm install
npm run dev
```

La API requiere su propio archivo:

```text
api/.env
```

Este archivo es independiente del `.env` de Laravel.

No se deben subir credenciales reales, secretos JWT ni credenciales de base de datos al repositorio.

## Base de datos

La aplicación utiliza MySQL.

Laravel utiliza las migraciones ubicadas en:

```text
database/migrations/
```

Entre las entidades principales se encuentran:

* doctores
* especialidades
* categorías de especialidad
* estudios
* servicios
* relación servicio-estudio
* usuarios
* sesiones
* cache
* jobs

La estructura de la base de datos se administra mediante las migraciones de Laravel.

## Sitemap

El proyecto contiene un comando Artisan para generar el sitemap:

```bash
php artisan sitemap:generate
```

También puede especificarse explícitamente la URL:

```bash
php artisan sitemap:generate --url=https://hospitalhdr.com
```

El comando genera:

```text
public/sitemap.xml
```

El sitemap contiene las rutas estáticas de la aplicación y las rutas correspondientes al directorio médico.

## Desarrollo local

### Requisitos

Se requiere:

* PHP 8.2 o superior
* Composer 2
* Node.js
* npm
* MySQL

Docker es opcional.

### Instalación

Clonar el repositorio:

```bash
git clone https://github.com/saul-greyna/HospitalHDR.git
cd HospitalHDR
```

Instalar dependencias PHP:

```bash
composer install
```

Instalar dependencias Node:

```bash
npm install
```

Crear el archivo de entorno local:

```text
.env
```

El `.env` local debe contener la configuración correspondiente al entorno de desarrollo.

No debe utilizarse el `.env` de producción para desarrollo.

Generar la clave de Laravel para una instalación nueva:

```bash
php artisan key:generate
```

Configurar las credenciales de MySQL en el `.env` local.

Ejecutar las migraciones cuando corresponda:

```bash
php artisan migrate
```

### Ejecutar el proyecto

Para iniciar Laravel:

```bash
php artisan serve
```

Para iniciar Vite:

```bash
npm run dev
```

También puede utilizarse el script de desarrollo definido por Composer:

```bash
composer run dev
```

## Build de producción

El frontend se compila mediante:

```bash
npm run build
```

El resultado se genera en:

```text
public/build/
```

El build no debe generarse manualmente en el servidor de producción.

El servidor recibe los archivos generados mediante el pipeline de GitHub Actions.

## Variables de entorno

El proyecto utiliza diferentes configuraciones dependiendo del entorno.

### Desarrollo

El entorno local utiliza:

```text
.env
```

Este archivo contiene las variables necesarias para ejecutar Laravel localmente.

### Producción

El `.env` de producción **no se encuentra en el repositorio**.

GitHub Actions construye el `.env` durante el deployment utilizando GitHub Actions Secrets.

Los valores sensibles de producción se almacenan como Secrets:

```text
APP_KEY
DB_DATABASE
DB_USERNAME
DB_PASSWORD
```

Los valores de infraestructura de GitHub Actions también se almacenan como Secrets:

```text
HOSTINGER_HOST
HOSTINGER_PORT
HOSTINGER_USER
HOSTINGER_SSH_KEY
```

Los valores no sensibles y propios de la configuración de producción se establecen durante el deployment, por ejemplo:

```text
APP_ENV=production
APP_DEBUG=false
APP_URL=https://hospitalhdr.com
APP_LOCALE=es
APP_FALLBACK_LOCALE=es
APP_FAKER_LOCALE=es_MX
APP_TIMEZONE=America/Mexico_City
```

No se debe subir ningún `.env` con credenciales reales al repositorio.

## Deployment a producción

El deployment se ejecuta mediante GitHub Actions.

El workflow se encuentra en:

```text
.github/workflows/
```

El deployment se activa cuando existe un `push` sobre:

```text
production
```

El flujo actual es:

```text
GitHub
   │
   ▼
push a production
   │
   ▼
GitHub Actions
   │
   ├── Checkout
   │
   ├── Node.js
   │
   ├── npm ci
   │
   ├── npm run build
   │
   ├── SSH
   │
   ├── Deploy Laravel
   │
   ├── Generar .env de producción
   │
   ├── composer install
   │
   ├── Preparar storage
   │
   ├── Deploy public/
   │
   └── php artisan optimize
   │
   ▼
Hostinger
```

### Estructura de producción

En Hostinger la aplicación utiliza dos directorios:

```text
/home/u932571146/domains/hospitalhdr.com/laravel_HospitalDR/
```

y:

```text
/home/u932571146/domains/hospitalhdr.com/public_html/
```

`public_html` funciona como document root del dominio.

La aplicación Laravel se encuentra fuera del document root:

```text
laravel_HospitalDR/
```

El archivo:

```text
public/index.php
```

se despliega como:

```text
public_html/index.php
```

El archivo:

```text
public/.htaccess
```

se despliega como:

```text
public_html/.htaccess
```

El `index.php` utilizado en ambos entornos de producción es compatible con ambas ubicaciones y determina dinámicamente la raíz de Laravel.

### Reconstrucción limpia

El deployment está diseñado para poder reconstruir la instalación sin depender de archivos anteriores del servidor.

`rsync --delete` permite que los archivos del servidor sean sincronizados con el contenido existente en el repositorio.

Los siguientes elementos se generan durante el deployment:

```text
vendor/
storage/
.env
public/build/
```

Los archivos públicos, incluyendo:

```text
public/index.php
public/.htaccess
```

son parte del repositorio y se despliegan hacia `public_html`.

El `.env` es una excepción: no se almacena en Git y se reconstruye durante el deployment a partir de GitHub Secrets.

Esto permite reconstruir la aplicación utilizando:

```text
Repositorio Git
+
GitHub Secrets
+
Dependencias disponibles en Hostinger
```

sin depender de un `.env`, `vendor`, `build` o `index.php` previamente existentes en el servidor.

## GitHub Actions Secrets

Para que el deployment funcione deben existir los siguientes Secrets:

```text
HOSTINGER_HOST
HOSTINGER_PORT
HOSTINGER_USER
HOSTINGER_SSH_KEY

APP_KEY
DB_DATABASE
DB_USERNAME
DB_PASSWORD
```

Los Secrets no deben imprimirse en los logs de GitHub Actions ni incorporarse directamente al código fuente.

## Flujo de trabajo Git en Visual Studio Code

El desarrollo normal se realiza en una rama de trabajo y los cambios se integran en:

```text
production
```

Para realizar un cambio desde la interfaz gráfica de Visual Studio Code:

### 1. Abrir el proyecto

Abrir la carpeta del repositorio en Visual Studio Code.

### 2. Modificar los archivos

Realizar el cambio requerido.

Por ejemplo:

```text
README.md
```

### 3. Revisar los cambios

Abrir:

```text
Source Control
```

en la barra lateral de Visual Studio Code.

También puede utilizarse:

```text
Ctrl + Shift + G
```

Visual Studio Code mostrará los archivos modificados.

Seleccionar un archivo para revisar el diff antes de confirmar los cambios.

### 4. Preparar el cambio

En Source Control, revisar la sección:

```text
Changes
```

y utilizar el botón `+` para hacer stage del archivo.

Para este cambio:

```text
README.md
```

debe quedar en:

```text
Staged Changes
```

### 5. Crear el commit

Escribir un mensaje descriptivo, por ejemplo:

```text
docs: actualizar documentación de deployment
```

y seleccionar:

```text
Commit
```

### 6. Cambiar a la rama production

Antes de hacer push, verificar la rama activa en la barra inferior de Visual Studio Code.

Debe aparecer:

```text
production
```

Si el cambio se realizó directamente sobre `production`, el commit quedará asociado a esa rama.

### 7. Hacer Push

Desde Source Control seleccionar:

```text
Sync Changes
```

o:

```text
Push
```

según la versión de Visual Studio Code.

El objetivo es que el commit llegue a:

```text
origin/production
```

No es necesario utilizar la terminal.

### 8. GitHub Actions

Cuando GitHub reciba el `push` sobre `production`, GitHub Actions iniciará automáticamente el workflow de producción.

El proceso puede revisarse desde:

```text
GitHub
→ Repository
→ Actions
→ Deploy production
```

El workflow debe completar todas las etapas correctamente.

La última verificación del deployment comprueba que:

```text
https://hospitalhdr.com/
```

responda correctamente.

## Flujo recomendado

El ciclo normal de desarrollo es:

```text
Desarrollo local
      │
      ▼
Modificar código
      │
      ▼
Revisar cambios en VS Code
      │
      ▼
Stage
      │
      ▼
Commit
      │
      ▼
Push a production
      │
      ▼
GitHub Actions
      │
      ▼
Build
      │
      ▼
Deployment por SSH
      │
      ▼
Hostinger
      │
      ▼
Verificación HTTP
```

## Seguridad

Nunca subir al repositorio:

```text
.env
api/.env
.env.production
claves privadas SSH
contraseñas
APP_KEY
secretos JWT
credenciales de MySQL
tokens
```

La configuración sensible de producción debe permanecer en GitHub Actions Secrets.

El archivo `.gitignore` debe mantenerse configurado para impedir que estos archivos entren accidentalmente al repositorio.

## Convenciones

Los cambios deben realizarse preferentemente en el entorno de desarrollo.

Antes de desplegar:

```text
1. Revisar el cambio.
2. Ejecutar el build cuando corresponda.
3. Revisar el diff.
4. Crear el commit.
5. Hacer push a production.
6. Revisar GitHub Actions.
7. Verificar la aplicación en producción.
```

## Estado del deployment

El deployment actual utiliza:

```text
GitHub Actions
        ↓
SSH
        ↓
Hostinger
        ↓
Laravel
        ↓
Vue/Vite
```

El objetivo del pipeline es que producción sea reproducible y que los archivos generados o de infraestructura no dependan de modificaciones manuales realizadas previamente en el servidor.

La configuración sensible permanece fuera del repositorio y es inyectada durante el deployment.
