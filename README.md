<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="frontend/public/brand/vitalmas-logo.svg">
    <img src="frontend/public/brand/vitalmas-logo-light.svg" alt="Vitalmas" height="72">
  </picture>
</p>

> **Gestión clínica para consultas privadas pequeñas.** Catálogo de enfermedades con síntomas y nivel de riesgo, fichas de médicos y pacientes, y citas, detrás de un login con JWT.

[![CI](https://github.com/albertocll/Vitalmas/actions/workflows/ci.yml/badge.svg)](https://github.com/albertocll/Vitalmas/actions/workflows/ci.yml)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white)](https://openjdk.org/projects/jdk/21/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Docker](https://img.shields.io/badge/Docker_Compose-listo-2496ED?logo=docker&logoColor=white)](https://docs.docker.com/compose/)

![Vitalmas en escritorio y en móvil](docs/img/mockup.png)

---

## 📖 Sobre el proyecto

**Vitalmas** es una aplicación web para la consulta médica del día a día. Junta en un mismo sitio lo que una clínica pequeña suele tener repartido entre hojas de cálculo y papel.

- Un **catálogo de 126 enfermedades** con su nivel de riesgo, si requieren operación, el tratamiento habitual y los síntomas asociados.
- **Médicos, pacientes y citas** con su historial, validación de datos en el servidor (DNI con letra, campos obligatorios) y paginación.
- **Acceso con usuario y contraseña**, token JWT y dos roles: `MEDICO` para el trabajo clínico y `ADMIN` para usuarios y estadísticas.

Está pensada para **clínicas privadas de 1 a 10 médicos**. Es un proyecto de portfolio de Alberto Claros, desarrollado durante el ciclo de DAM y mantenido después como producto.

---

## 📱 Pantallas

| Listado de enfermedades | Detalle |
|:---:|:---:|
| ![Listado de enfermedades con búsqueda y nivel de riesgo](docs/img/enfermedades.png) | ![Detalle de una enfermedad con tratamiento y síntomas](docs/img/detalle.png) |
| **Búsqueda al vuelo** | **Acceso** |
| ![Búsqueda de enfermedades por nombre](docs/img/busqueda.png) | ![Pantalla de login](docs/img/login.png) |

| Móvil: listado | Móvil: detalle | API documentada |
|:---:|:---:|:---:|
| <img src="docs/img/movil-enfermedades.png" alt="Listado en móvil" width="240"> | <img src="docs/img/movil-detalle.png" alt="Detalle en móvil" width="240"> | <img src="docs/img/swagger.png" alt="Swagger UI con todos los endpoints" width="420"> |

Las capturas son de la app real, backend y base de datos incluidos. Las saca el flujo [`capturas.yml`](.github/workflows/capturas.yml) en GitHub Actions: levanta PostgreSQL, el backend y el frontend, crea un usuario temporal con contraseña aleatoria y hace las fotos con Playwright.

---

## ✨ Características

- 🩺 **Catálogo de enfermedades** con búsqueda por nombre, filtro por nivel de riesgo y por síntoma, y detalle con tratamiento y síntomas
- 👨‍⚕️ **Médicos y pacientes** con alta, edición, baja, búsqueda de paciente por DNI e historial de citas de cada uno
- 📅 **Citas** entre médico y paciente, con estado de realizada o pendiente
- 📊 **Estadísticas** de uso para el rol `ADMIN`
- 🔐 **Login con JWT**, refresh token, logout y contraseñas cifradas con BCrypt
- ✅ **Validación en el servidor** con Bean Validation y errores en un formato común
- 📘 **API documentada** con OpenAPI y Swagger UI, con autenticación Bearer desde la propia página
- 🐳 **Arranque con un comando** gracias a Docker Compose

---

## 🛠 Stack tecnológico

### Backend
- Java 21 y Spring Boot 3.5 (Web, Data JPA, Security, Validation, Actuator)
- PostgreSQL 16 con Hibernate
- JWT con jjwt y contraseñas con BCrypt
- springdoc-openapi para Swagger UI
- JUnit 5 y Mockito

### Frontend
- React 19 con Vite 7
- React Router 7
- Tailwind CSS 4
- nginx para servir la build y hacer de proxy a la API

### Infraestructura y calidad
- Docker y Docker Compose
- GitHub Actions: build y tests en cada PR, y capturas automáticas para este README

---

## 🏗 Arquitectura

```mermaid
flowchart LR
    U[Navegador] -->|HTTP| N[nginx + React<br/>:5173]
    N -->|/api| B[Spring Boot<br/>:8080]
    B -->|JPA| D[(PostgreSQL 16<br/>:5433)]
    B -.->|JWT| U
```

El frontend nunca habla directamente con la base de datos. Todas las peticiones pasan por la API, que valida el token en un filtro de Spring Security y aplica las reglas por rol antes de llegar a los controladores.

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
│   ├── src/components/       Cabecera, pie, badge de riesgo, rutas protegidas
│   ├── src/pages/            Inicio, login, listado y detalle
│   ├── src/api.js            Cliente de la API
│   ├── nginx.conf
│   └── Dockerfile
├── docs/
│   ├── capturas/             Script de Playwright para las capturas
│   └── img/                  Imágenes de este README
├── .github/workflows/        CI y capturas
├── docker-compose.yml
└── docker-compose.override.example.yml
```

---

## ⚙ Puesta en marcha

### Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) en marcha
- Git

No hace falta tener Java ni Node instalados. Docker compila y arranca todo.

### Arranque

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
| `SECURITY_JWT_SECRET` | Clave para firmar los tokens | Obligatorio cambiarla fuera de local |
| `SPRING_PROFILES_ACTIVE` | Con `edu` la API se abre sin login para pruebas en clase. Con cualquier otro perfil se aplica la seguridad completa | `prod` en Docker |
| `PORT` | Puerto del backend | `8080` |
| `BACKEND_URL` | Dirección del backend para el proxy de nginx. Hoy nginx usa `http://backend:8080` fijo; leerla de verdad está en M7 | `http://backend:8080` |

---

## 🗺 Hoja de ruta

- [x] API REST con Spring Boot, PostgreSQL y JWT
- [x] Frontend en React con login, listado y detalle de enfermedades
- [x] Tests unitarios y CI en GitHub Actions
- [x] Docker Compose para levantarlo todo con un comando
- [x] Identidad visual nueva y capturas automáticas
- [ ] Landing pública con demo navegable sin backend (M6)
- [ ] Blindaje de seguridad y Spring Boot 4.1 (M7)
- [ ] Pantallas de médicos, pacientes, agenda de citas y estadísticas (M8)

---

## 👤 Autor

**Alberto Claros López**, desarrollador junior full-stack en Sevilla.

- GitHub: [@albertocll](https://github.com/albertocll)
- LinkedIn: [albertocll](https://www.linkedin.com/in/albertocll/)

Colaborador: **Hugo Paramés** ([@Hugo-Parames-Baeza](https://github.com/Hugo-Parames-Baeza)).
