// Genera src/demo/catalogo.json a partir de backend/src/main/resources/data.sql,
// para que la demo use exactamente las mismas enfermedades y síntomas que la app.
// Uso: node scripts/datos-demo.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const sql = readFileSync(resolve(aqui, "../../backend/src/main/resources/data.sql"), "utf8");

const valores = (linea) =>
  [...linea.matchAll(/'((?:[^']|'')*)'|\b(TRUE|FALSE)\b/gi)].map((m) =>
    m[1] !== undefined ? m[1].replace(/''/g, "'") : m[2].toUpperCase() === "TRUE"
  );

const sintomas = new Map();
const enfermedades = [];
const relaciones = [];

for (const linea of sql.split("\n")) {
  const values = linea.slice(linea.indexOf("VALUES") + 6);
  if (/^INSERT INTO sintomas /i.test(linea)) {
    const [id, nombre, descripcion] = valores(values);
    sintomas.set(id, { id, nombre, descripcion });
  } else if (/^INSERT INTO enfermedades /i.test(linea)) {
    const [id, nombre, nivelRiesgo, operar, tratamiento] = valores(values);
    enfermedades.push({ id, nombre, nivelRiesgo, operar, tratamiento, sintomas: [] });
  } else if (/^INSERT INTO enfermedad_sintoma /i.test(linea)) {
    relaciones.push(valores(values));
  }
}

const porId = new Map(enfermedades.map((e) => [e.id, e]));
for (const [enfermedadId, sintomaId] of relaciones) {
  const e = porId.get(enfermedadId);
  const s = sintomas.get(sintomaId);
  if (e && s) e.sintomas.push(s);
}

const salida = resolve(aqui, "../src/demo/catalogo.json");
writeFileSync(salida, JSON.stringify({ sintomas: [...sintomas.values()], enfermedades }, null, 2) + "\n");
console.log(`${enfermedades.length} enfermedades, ${sintomas.size} síntomas, ${relaciones.length} relaciones`);
