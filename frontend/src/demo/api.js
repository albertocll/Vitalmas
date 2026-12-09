// API falsa de la demo: responde en el navegador con la misma forma que el backend real.
// Solo se carga cuando VITE_DEMO=true (ver src/api.js); el build normal no la incluye.
import { USUARIO_DEMO, estadoInicial } from "./datos.js";

// Estado en memoria: crear, editar y borrar funcionan, y al recargar la página vuelve al inicio.
let db = estadoInicial();
const TOKEN_DEMO = "demo";

const json = (status, body) =>
  new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const nuevoId = () => crypto.randomUUID();

function pagina(lista, params) {
  const size = Number(params.get("size") ?? 20);
  const page = Number(params.get("page") ?? 0);
  const content = lista.slice(page * size, page * size + size);
  return {
    content,
    totalElements: lista.length,
    totalPages: Math.max(1, Math.ceil(lista.length / size)),
    size,
    number: page,
    first: page === 0,
    last: (page + 1) * size >= lista.length,
  };
}

function recurso(lista, id) {
  return db[lista].find((x) => x.id === id || x.nombre === id);
}

async function cuerpo(init) {
  try {
    return init?.body ? JSON.parse(init.body) : {};
  } catch {
    return {};
  }
}

export async function demoFetch(input, init = {}) {
  const url = new URL(typeof input === "string" ? input : input.url, window.location.origin);
  const metodo = (init.method ?? "GET").toUpperCase();
  const partes = url.pathname.replace(/^.*\/api\//, "").split("/").filter(Boolean).map(decodeURIComponent);
  const [base, id, sub] = partes;
  const params = url.searchParams;

  // Una pequeña espera para que la demo se comporte como una red de verdad.
  await new Promise((r) => setTimeout(r, 150));

  if (base === "auth" && id === "login") {
    const { usuario, password } = await cuerpo(init);
    if (usuario === USUARIO_DEMO.usuario && password === USUARIO_DEMO.password) {
      return json(200, { token: TOKEN_DEMO, refreshToken: TOKEN_DEMO });
    }
    return json(401, { error: "Usuario o contraseña incorrectos" });
  }
  if (base === "auth" && id === "logout") return json(204);
  if (base === "ping") return json(200, "pong");

  const auth = new Headers(init.headers).get("Authorization");
  if (auth !== `Bearer ${TOKEN_DEMO}`) return json(401, { error: "No autenticado" });

  switch (base) {
    case "stats":
      return json(200, {
        medicos: db.medicos.length,
        pacientes: db.pacientes.length,
        citas_totales: db.citas.length,
        citas_realizadas: db.citas.filter((c) => c.realizada).length,
        citas_pendientes: db.citas.filter((c) => !c.realizada).length,
        enfermedades: db.enfermedades.length,
      });

    case "sintomas":
      if (id) return recurso("sintomas", id) ? json(200, recurso("sintomas", id)) : json(404);
      return json(200, db.sintomas);

    case "enfermedades": {
      if (!id) {
        if (metodo === "POST") {
          const e = { id: nuevoId(), sintomas: [], ...(await cuerpo(init)) };
          db.enfermedades.push(e);
          return json(201, e);
        }
        let lista = db.enfermedades;
        const nombre = params.get("nombre")?.toLowerCase();
        if (nombre) lista = lista.filter((e) => e.nombre.toLowerCase().includes(nombre));
        if (params.get("nivelRiesgo")) lista = lista.filter((e) => e.nivelRiesgo === params.get("nivelRiesgo"));
        if (params.get("sintomaId")) lista = lista.filter((e) => e.sintomas.some((s) => s.id === params.get("sintomaId")));
        return json(200, pagina(lista, params));
      }
      const e = recurso("enfermedades", id);
      if (!e) return json(404);
      if (sub === "sintomas") return json(200, e.sintomas);
      return json(200, e);
    }

    case "medicos":
    case "pacientes":
    case "citas": {
      if (base === "pacientes" && id === "dni") {
        const p = db.pacientes.find((x) => x.dni === sub);
        return p ? json(200, p) : json(404);
      }
      if (!id) {
        if (metodo === "POST") {
          const datos = await cuerpo(init);
          const nuevo = { id: nuevoId(), ...datos };
          if (base === "citas") {
            nuevo.medico = recurso("medicos", params.get("medicoId"));
            nuevo.paciente = recurso("pacientes", params.get("pacienteId"));
            nuevo.realizada = Boolean(datos.realizada);
            if (!nuevo.medico || !nuevo.paciente) return json(400, { error: "Médico o paciente no encontrado" });
          }
          db[base].push(nuevo);
          return json(201, nuevo);
        }
        return json(200, pagina(db[base], params));
      }
      const item = recurso(base, id);
      if (!item) return json(404);
      if (sub === "citas") {
        const clave = base === "medicos" ? "medico" : "paciente";
        return json(200, db.citas.filter((c) => c[clave].id === item.id));
      }
      if (metodo === "PUT") {
        Object.assign(item, await cuerpo(init), { id: item.id });
        return json(200, item);
      }
      if (metodo === "DELETE") {
        db[base] = db[base].filter((x) => x.id !== item.id);
        return json(204);
      }
      return json(200, item);
    }

    default:
      return json(404, { error: "Esta ruta no existe en la demo" });
  }
}

