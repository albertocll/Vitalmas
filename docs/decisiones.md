# Decisiones

Qué se eligió en Vitalmas y por qué.

## JWT en lugar de sesiones

La API es REST y sin estado: no guarda sesiones en el servidor. Cada petición lleva su token en la cabecera `Authorization: Bearer`, y un filtro de Spring Security lo valida y aplica las reglas por rol (`MEDICO` y `ADMIN`) antes de llegar a los controladores. Así el frontend y el backend pueden vivir en servidores distintos sin compartir cookies, y la misma API sirve a cualquier cliente.

- El token de acceso dura 24 horas y el refresh token 7 días.
- Las contraseñas se guardan con BCrypt.

Lo que falta está en la milestone M7. Hoy `JwtUtil` genera la clave de firma al arrancar, así que un reinicio invalida todos los tokens y la variable `SECURITY_JWT_SECRET` no se usa. El logout tampoco invalida el token y el refresh token se acepta como token de acceso. Están documentados como issues y no se ocultan en el README.

## PostgreSQL

Los datos de una consulta son relacionales: una cita une un médico y un paciente, y una enfermedad tiene muchos síntomas que se repiten entre enfermedades. PostgreSQL lo resuelve con claves foráneas y tablas intermedias, es libre y es lo que se pide en la mayoría de ofertas de backend Java.

- Hibernate crea y actualiza el esquema (`ddl-auto=update`), y `data.sql` carga las 126 enfermedades y sus síntomas al arrancar.
- En local se publica en el puerto 5433, porque el 5432 suele estar ocupado por otra instalación de PostgreSQL.

## Docker Compose

Base de datos, backend y frontend se levantan con un solo `docker compose up -d --build`. Quien clona el repo no necesita instalar Java, Maven, Node ni PostgreSQL, y las versiones son las mismas en cualquier máquina.

- El frontend se sirve con nginx, que además hace de proxy de `/api` al backend. Así el navegador habla con un solo origen.
- Las variables de cada entorno van en `docker-compose.override.yml`, que está en el `.gitignore`. En el repo solo hay un ejemplo sin valores reales.

## Demo sin backend

Para enseñar la app hace falta que se pueda abrir con un enlace, y mantener un backend y una base de datos encendidos cuesta dinero cada mes. La demo es el mismo frontend compilado con `npm run build:demo`:

- `src/api.js` manda las peticiones a `src/demo/api.js` en lugar de a la red. Esa API falsa contesta con la misma forma que el backend real, así que las pantallas no saben que están en una demo.
- Las enfermedades y los síntomas se generan desde `data.sql` con `npm run datos:demo`, para que la demo enseñe los mismos datos que la app. Los médicos, pacientes y citas son ficticios.
- El login acepta `demo` / `demo` y no hay JWT real.
- Todo vive en memoria: se puede crear, editar y borrar, y al recargar vuelve al estado inicial.
- La comprobación `import.meta.env.VITE_DEMO === "true"` se resuelve al compilar, así que el build normal no incluye ni una línea de la demo.

## GitHub Pages en lugar de Railway o Netlify

La landing y la demo son archivos estáticos, y GitHub Pages los sirve gratis desde el propio repositorio. El flujo `pages.yml` compila la demo, la junta con la landing de `web/` y lo publica en la rama `gh-pages` cada vez que cambia `main`.

- GitHub Pages no sabe de rutas de React. Su `404.html` devuelve cualquier ruta de `/demo/...` a la app con `?ruta=`, y la app restaura la dirección antes de arrancar el router.
- El backend no está desplegado. Hacerlo pide un servidor y una base de datos de pago o con límites, y antes tiene que estar cerrada M7.

## Capturas automáticas

Las capturas del README salen de la app real con su backend, no de la demo. El flujo `capturas.yml` levanta PostgreSQL, el backend y el frontend en GitHub Actions, crea un usuario temporal con una contraseña aleatoria que no queda en ningún sitio, y hace las fotos con Playwright. Al automatizarlo apareció un fallo real: tras iniciar sesión la app se quedaba en la pantalla de login hasta recargar.
