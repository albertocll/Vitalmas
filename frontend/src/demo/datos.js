// Datos de ejemplo de la demo. Son ficticios: ninguna persona ni cita es real.
// Las enfermedades y los síntomas salen de backend/src/main/resources/data.sql
// (ver scripts/datos-demo.mjs).
import catalogo from "./catalogo.json";

const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";
const dni = (numero) => `${numero}${LETRAS_DNI[Number(numero) % 23]}`;

export const USUARIO_DEMO = { usuario: "demo", password: "demo", nombre: "Usuario demo", rol: "MEDICO" };

export const medicos = [
  { id: "d0000001-0000-4000-8000-000000000001", nombre: "Laura Gómez Ruiz", especialidad: "Medicina de familia" },
  { id: "d0000002-0000-4000-8000-000000000002", nombre: "Javier Moreno Díaz", especialidad: "Cardiología" },
  { id: "d0000003-0000-4000-8000-000000000003", nombre: "Carmen Navarro León", especialidad: "Neumología" },
  { id: "d0000004-0000-4000-8000-000000000004", nombre: "Pablo Serrano Gil", especialidad: "Endocrinología" },
];

export const pacientes = [
  ["Ana Martín Torres", "10000001"],
  ["Luis Fernández Ortega", "10000002"],
  ["María Jiménez Romero", "10000003"],
  ["Sergio Castro Vidal", "10000004"],
  ["Lucía Herrera Molina", "10000005"],
  ["Diego Ramos Blanco", "10000006"],
  ["Elena Delgado Suárez", "10000007"],
  ["Raúl Ortiz Prieto", "10000008"],
  ["Marta Rubio Cano", "10000009"],
  ["Andrés Marín Lozano", "10000010"],
  ["Paula Vega Iglesias", "10000011"],
  ["Hugo Santos Pastor", "10000012"],
].map(([nombre, numero], i) => ({
  id: `f00000${String(i + 1).padStart(2, "0")}-0000-4000-8000-0000000000${String(i + 1).padStart(2, "0")}`,
  nombre,
  dni: dni(numero),
}));

const MOTIVOS = [
  "Revisión de tensión arterial",
  "Control de glucosa",
  "Tos persistente",
  "Dolor de pecho al hacer esfuerzo",
  "Renovación de tratamiento",
  "Resultados de analítica",
  "Revisión anual",
  "Dificultad para respirar",
  "Dolor de cabeza frecuente",
  "Seguimiento tras alta",
];

// 20 citas repartidas en las dos semanas alrededor de la fecha en que se abre la demo.
// Las de días pasados salen como realizadas.
function generarCitas() {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const citas = [];
  for (let i = 0; i < 20; i++) {
    const fecha = new Date(hoy);
    fecha.setDate(hoy.getDate() - 5 + Math.floor(i * 0.75));
    fecha.setHours(9 + (i % 5) * 2, i % 2 ? 30 : 0);
    citas.push({
      id: `c00000${String(i + 1).padStart(2, "0")}-0000-4000-8000-0000000000${String(i + 1).padStart(2, "0")}`,
      medico: medicos[i % medicos.length],
      paciente: pacientes[(i * 5) % pacientes.length],
      motivo: MOTIVOS[i % MOTIVOS.length],
      fechaHora: toLocalDateTime(fecha),
      realizada: fecha < hoy,
    });
  }
  return citas;
}

// Mismo formato que LocalDateTime en la API: 2026-12-08T09:30:00
function toLocalDateTime(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:00`;
}

export function estadoInicial() {
  return {
    sintomas: structuredClone(catalogo.sintomas),
    enfermedades: structuredClone(catalogo.enfermedades),
    medicos: structuredClone(medicos),
    pacientes: structuredClone(pacientes),
    citas: generarCitas(),
  };
}
