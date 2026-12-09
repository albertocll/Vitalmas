<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="frontend/public/brand/vitalmas-logo.svg">
    <img src="frontend/public/brand/vitalmas-logo-light.svg" alt="Vitalmas" height="72">
  </picture>
</p>

> **Gestión clínica para consultas privadas pequeñas.** Catálogo de enfermedades con su riesgo, tratamiento y síntomas, API de médicos, pacientes y citas, y acceso con JWT. Spring Boot y PostgreSQL por detrás, React por delante, todo en Docker.

[![CI](https://github.com/albertocll/Vitalmas/actions/workflows/ci.yml/badge.svg)](https://github.com/albertocll/Vitalmas/actions/workflows/ci.yml)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white)](https://openjdk.org/projects/jdk/21/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Docker](https://img.shields.io/badge/Docker_Compose-listo-2496ED?logo=docker&logoColor=white)](https://docs.docker.com/compose/)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-06B6D4)](LICENSE)

**Web:** [albertocll.github.io/Vitalmas](https://albertocll.github.io/Vitalmas/) · [Demo en el navegador](https://albertocll.github.io/Vitalmas/demo/)

**Pruébala sin instalar nada:** la demo corre entera en tu navegador con datos de ejemplo. Entra con `demo` / `demo` o con el botón **Entrar como demo**.

![Vitalmas en escritorio y en móvil](docs/img/mockup.png)

---

## 📖 Sobre el proyecto

**Vitalmas** es una aplicación web para el día a día de una consulta médica pequeña, que suele tener la información repartida entre hojas de cálculo y papel.

- Un **catálogo de 126 enfermedades** con su nivel de riesgo, si requieren operación, el tratamiento habitual y los síntomas asociados.
- Una **API de médicos, pacientes y citas** con historial, validación en el servidor (DNI con letra, campos obligatorios) y paginación.
- **Acceso con usuario y contraseña**, token JWT y dos roles: `MEDICO` para el trabajo clínico y `ADMIN` para usuarios y estadísticas.

Está pensada para **clínicas privadas de 1 a 10 médicos**. Proyecto de portfolio de Alberto Claros López, empezado durante el ciclo de DAM y mantenido después como producto.

---

## 📍 Estado del proyecto

A 9 de diciembre de 2026:

| | Estado |
|---|---|
| API REST (enfermedades, síntomas, médicos, pacientes, citas, usuarios y estadísticas) | Hecha |
| Login con JWT, refresh token y roles | Hecho |
| Frontend: login, listado, búsqueda y ficha de enfermedades | Hecho |
| Tests unitarios y CI en GitHub Actions | Hechos, 22 tests |
| Docker Compose para levantarlo todo | Hecho |
| Demo sin backend con datos de ejemplo | Publicada en [GitHub Pages](https://albertocll.github.io/Vitalmas/demo/) |
| Web de presentación | Publicada en [GitHub Pages](https://albertocll.github.io/Vitalmas/) |
| Blindaje de seguridad y Spring Boot 4.1 (M7) | Pendiente |
| Pantallas de médicos, pacientes, agenda de citas y estadísticas (M8) | Pendiente. La API ya existe |
| Despliegue con backend | Sin desplegar. Se arranca en local con Docker Compose |

### la demo

<p align="center">
  <a href="https://albertocll.github.io/Vitalmas/demo/"><img src="docs/img/qr-demo.png" alt="Código QR que abre la demo de Vitalmas" width="180"></a>
</p>

Escanea el código con el móvil o [abre la demo](https://albertocll.github.io/Vitalmas/demo/). Es el frontend real compilado en modo demo: no hay backend detrás y los cambios se pierden al recargar. Las enfermedades y los síntomas son los mismos datos iniciales de la app. Los médicos, pacientes y citas son ficticios.

---

## 📱 Pantallas

<p align="center">
  <img src="docs/img/demo.gif" alt="Recorrido por la demo: entrar como demo, listado de enfermedades, búsqueda y ficha de una enfermedad" width="720">
</p>

<p align="center"><em>Entrar, recorrer el listado, buscar "cardi" y abrir una ficha, en 13 segundos.</em></p>

| Listado de enfermedades | Ficha |
|:---:|:---:|
| ![Listado de enfermedades con búsqueda y nivel de riesgo](docs/img/enfermedades.png) | ![Ficha de una enfermedad con tratamiento y síntomas](docs/img/detalle.png) |
| **Búsqueda al vuelo** | **Acceso** |
| ![Búsqueda de enfermedades por nombre](docs/img/busqueda.png) | ![Pantalla de login](docs/img/login.png) |

| Móvil: listado | Móvil: ficha | API documentada |
|:---:|:---:|:---:|
| <img src="docs/img/movil-enfermedades.png" alt="Listado en móvil" width="240"> | <img src="docs/img/movil-detalle.png" alt="Ficha en móvil" width="240"> | <img src="docs/img/swagger.png" alt="Swagger UI con todos los endpoints" width="420"> |

Las capturas son de la app real con su backend y su base de datos. Las saca el flujo [`capturas.yml`](.github/workflows/capturas.yml) en GitHub Actions: levanta PostgreSQL, el backend y el frontend, crea un usuario temporal con contraseña aleatoria y hace las fotos con Playwright. El GIF sale de la demo.

---

## ✨ Características

- 🩺 **Catálogo de enfermedades** con búsqueda por nombre y ficha con riesgo, operación, tratamiento y síntomas
- 🎨 **Riesgo por color**: alto, moderado y bajo se distinguen de un vistazo
- 🔎 **Filtros en la API** por nombre, nivel de riesgo y síntoma
- 👨‍⚕️ **Médicos y pacientes** en la API, con alta, edición, baja, búsqueda de paciente por DNI e historial de citas
- 📅 **Citas** entre médico y paciente, con estado de realizada o pendiente
- 📊 **Estadísticas** de uso para el rol `ADMIN`
- 🔐 **Login con JWT**, refresh token, logout y contraseñas cifradas con BCrypt
- ✅ **Validación en el servidor** con Bean Validation y errores en un formato común
- 📘 **API documentada** con OpenAPI y Swagger UI, con autenticación Bearer desde la propia página
- 🧪 **Demo sin backend** que se publica sola en GitHub Pages
- 🐳 **Arranque con un comando** gracias a Docker Compose

---

## 🛠 Stack tecnológico

### Backend
- **Lenguaje y framework:** Java 21 y Spring Boot 3.5 (Web, Data JPA, Security, Validation, Actuator)
- **Base de datos:** PostgreSQL 16 con Hibernate
- **Seguridad:** JWT con jjwt y contraseñas con BCrypt
- **Documentación:** springdoc-openapi con Swagger UI
- **Tests:** JUnit 5 y Mockito

### Frontend
- **Librería:** React 19 con Vite 7
- **Rutas:** React Router 7
- **Estilos:** Tailwind CSS 4
- **Servidor:** nginx para servir la build y hacer de proxy a la API

### Infraestructura
- **Contenedores:** Docker y Docker Compose
- **CI:** GitHub Actions compila y pasa los tests en cada pull request
- **Web y demo:** GitHub Actions publica la landing y la demo en la rama `gh-pages`
- **Capturas:** GitHub Actions y Playwright sobre la app real

---

## 🏗 Arquitectura

```mermaid
flowchart LR
    U["🧑‍⚕️ Navegador"] -->|HTTP| N["⚛️ nginx + React<br/>:5173"]
    N -->|/api| B["☕ Spring Boot<br/>:8080"]
    B -->|JPA| D[("🐘 PostgreSQL 16<br/>:5433")]
    B -.->|JWT| U
    G["🌐 GitHub Pages<br/>landing + demo"] -.->|sin backend| U
```

El frontend nunca habla directamente con la base de datos. Todas las peticiones pasan por la API, que valida el token en un filtro de Spring Security y aplica las reglas por rol antes de llegar a los controladores.

La demo de GitHub Pages es el mismo frontend compilado en modo demo: las peticiones las contesta `frontend/src/demo` en el navegador con datos de ejemplo. Más detalle en [decisiones](docs/decisiones.md).

---

## 📁 Estructura del repositorio

```
Vitalmas/
├── backend/                  API REST en Spring Boot
│   ├── src/main/java/api/
│   │   ├── config/           Seguridad, filtro JWT, CORS, OpenAPI
│   │   ├── dto/              Objetos de entrada y salida
│   │   ├── model/            Entidades JPA
│   │   ├── repository/       Repositorios de Spring Data
│   │   ├── service/          Lógica de negocio
│   │   ├── util/             Generación y validación de JWT
│   │   ├── validation/       Manejador global de errores
│   │   └── web/              Controladores REST
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql          Datos iniciales (enfermedades y síntomas)
│   ├── src/test/java/        Tests unitarios de servicios
│   └── Dockerfile
├── frontend/                 Aplicación React
│   ├── public/brand/         Logo y favicons
│   ├── scripts/              Genera los datos de la demo desde data.sql
│   ├── src/components/       Cabecera, pie, badge de riesgo, rutas protegidas
│   ├── src/demo/             API falsa y datos de ejemplo de la demo
│   ├── src/pages/            Inicio, login, listado y ficha
│   ├── src/api.js            Cliente de la API (real o demo)
│   ├── nginx.conf
│   └── Dockerfile
├── web/                      Landing de GitHub Pages y su 404
├── docs/
│   ├── capturas/             Scripts de las capturas y del QR
│   ├── img/                  Capturas, portada, GIF y QR
│   └── decisiones.md         Qué se eligió y por qué
├── .github/workflows/        CI, capturas y publicación de la web
├── docker-compose.yml
├── docker-compose.override.example.yml
└── LICENSE
```

---

## ⚙ Puesta en marcha

### Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) en marcha
- Git

No hace falta tener Java ni Node instalados. Docker compila y arranca todo.

### Con Docker Compose

```bash
git clone https://github.com/albertocll/Vitalmas.git
cd Vitalmas
cp docker-compose.override.example.yml docker-compose.override.yml
docker compose up -d --build
```

`docker-compose.override.yml` está en el `.gitignore`. Ahí van las variables de tu entorno local, como la clave JWT. Cambia los valores de ejemplo antes de usarlo fuera de tu máquina.

| Servicio | URL |
|---|---|
| Aplicación | http://localhost:5173 |
| API | http://localhost:8080 |
| Swagger UI | http://localhost:8080/swagger-ui/index.html |
| Comprobación de salud | http://localhost:8080/api/ping |

PostgreSQL se publica en el puerto **5433** para no chocar con una instalación local que ya use el 5432.

### Desarrollo sin Docker

```bash
# Base de datos
docker compose up -d postgres

# Backend (Java 21 y Maven)
cd backend
mvn spring-boot:run

# Frontend (Node 22), en otra terminal
cd frontend
npm install
npm run dev
```

Vite redirige `/api` al backend en `localhost:8080`, así que el frontend funciona igual que dentro de Docker.

### Demo sin backend

```bash
cd frontend
npm install
npm run demo          # en local, en http://localhost:5173
npm run build:demo    # la build que va a GitHub Pages, en dist/
```

La web completa (landing más demo) se monta con `bash web/montar.sh` después de `npm run build:demo`. Al cambiar `data.sql`, `npm run datos:demo` regenera las enfermedades de la demo.

---

## 🧪 Tests

```bash
cd backend
mvn test
```

22 tests unitarios con JUnit 5 y Mockito sobre los servicios de citas, enfermedades, médicos, pacientes y usuarios. El CI los ejecuta en cada pull request junto con la build del frontend.

---

## 🔌 API

Todas las rutas salvo login, refresh, ping y Swagger necesitan la cabecera `Authorization: Bearer <token>`. La referencia completa con ejemplos está en Swagger UI.

| Recurso | Rutas | Rol |
|---|---|---|
| Autenticación | `POST /api/auth/login`, `/refresh`, `/logout` | Público (login y refresh) |
| Registro | `POST /api/auth/register` | `ADMIN` |
| Enfermedades | `GET/POST /api/enfermedades`, `GET /api/enfermedades/{id}`, filtros `?nombre=`, `?nivelRiesgo=`, `?sintomaId=` | `MEDICO`, `ADMIN` |
| Síntomas de una enfermedad | `GET /api/enfermedades/{id}/sintomas`, `POST/DELETE /api/enfermedades/{id}/sintomas/{sintomaId}` | `MEDICO`, `ADMIN` |
| Síntomas | `GET /api/sintomas`, `GET /api/sintomas/{id}` | `MEDICO`, `ADMIN` |
| Médicos | `GET/POST /api/medicos`, `GET/PUT/DELETE /api/medicos/{id}`, `GET /api/medicos/{id}/citas` | `MEDICO`, `ADMIN` |
| Pacientes | `GET/POST /api/pacientes`, `GET/PUT/DELETE /api/pacientes/{id}`, `GET /api/pacientes/dni/{dni}`, `GET /api/pacientes/{id}/citas` | `MEDICO`, `ADMIN` |
| Citas | `GET /api/citas`, `POST /api/citas?medicoId=&pacienteId=`, `GET/PUT/DELETE /api/citas/{id}` | `MEDICO`, `ADMIN` |
| Usuarios | `GET /api/usuarios`, `GET/PUT/DELETE /api/usuarios/{id}`, `PUT /api/usuarios/me/password` | `ADMIN` |
| Estadísticas | `GET /api/stats` | `ADMIN` |
| Salud | `GET /api/ping` | Público |

---

## 🔐 Seguridad

Lo que hay hoy:

- Contraseñas cifradas con BCrypt
- API sin estado con JWT y reglas por rol en Spring Security
- Validación de entrada en el servidor para médicos, pacientes y enfermedades
- Secretos y cadenas de conexión leídos de variables de entorno, sin valores reales en el repositorio

Lo que falta está abierto y a la vista en la milestone [M7, blindaje de seguridad](https://github.com/albertocll/Vitalmas/milestones): límite de intentos de login, control de acceso por propietario en citas y pacientes, DTOs de salida para no exponer entidades, clave JWT estable desde el entorno, y subida a Spring Boot 4.1. Si encuentras un fallo, abre una issue.

---

## 🔧 Variables de entorno

| Variable | Para qué sirve | Valor por defecto en local |
|---|---|---|
| `SPRING_DATASOURCE_URL` | Cadena JDBC de PostgreSQL | `jdbc:postgresql://localhost:5433/vitalmas` |
| `SPRING_DATASOURCE_USERNAME` | Usuario de la base de datos | `vitalmas` |
| `SPRING_DATASOURCE_PASSWORD` | Contraseña de la base de datos | La del override local |
| `SECURITY_JWT_SECRET` | Clave para firmar los tokens. Hoy `JwtUtil` genera una clave aleatoria en cada arranque y no lee esta variable; usarla está en M7 | Obligatorio cambiarla fuera de local |
| `SPRING_PROFILES_ACTIVE` | Con `edu` la API se abre sin login para pruebas en clase. Con cualquier otro perfil se aplica la seguridad completa | `prod` en Docker |
| `PORT` | Puerto del backend | `8080` |
| `BACKEND_URL` | Dirección del backend para el proxy de nginx. Hoy nginx usa `http://backend:8080` fijo; leerla de verdad está en M7 | `http://backend:8080` |

---

## 🎨 Paleta

| Color | HEX | Uso |
|-------|-----|-----|
| ⬛ Fondo | `#0B1220` | Fondo de la app y de la web |
| ◼️ Tarjeta | `#111A2E` | Tarjetas de la web |
| 🟦 Cian | `#06B6D4` | Logo, acento y botones |
| 🟦 Cian oscuro | `#0E7490` | Logo sobre fondo claro |
| ⬜ Texto | `#F1F5F9` | Texto principal |
| 🩶 Gris | `#94A3B8` | Texto secundario |

---

## 🗺 Hoja de ruta

- [x] M1 a M4: fundamentos, funcionalidad médica, seguridad y usuarios, calidad y extras
- [x] M6: identidad visual, README con capturas reales, demo sin backend y web en GitHub Pages
- [ ] M7: blindaje de seguridad y Spring Boot 4.1
- [ ] M8: pantallas de médicos, pacientes, agenda de citas y estadísticas
- [ ] Despliegue con backend

---

## ⚠️ Aviso

Vitalmas es un proyecto de portfolio. Los datos de la demo son de ejemplo y ficticios, y la app no está pensada para guardar datos clínicos reales mientras M7 siga abierta.

---

## 👤 Autor

**Alberto Claros López**, desarrollador junior full-stack en Sevilla.

- 💻 GitHub: [@albertocll](https://github.com/albertocll)
- 💼 LinkedIn: [albertocll](https://www.linkedin.com/in/albertocll/)

Colaborador: **Hugo Paramés** ([@Hugo-Parames-Baeza](https://github.com/Hugo-Parames-Baeza)).

---

## 📄 Licencia

MIT. Puedes usarla, cambiarla y repartirla como quieras. Ver [LICENSE](LICENSE).
