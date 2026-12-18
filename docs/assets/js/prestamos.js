/* prestamos.js · Integrante C · catalogo.html
   «Mis préstamos» desde data/cuenta.json y la regla de renovación.
   Completa los TODO en orden, con la guía abierta (E03). */

const MAX_RENOVACIONES = 3;    // reglamento: hasta tres veces
const DIAS_POR_RENOVACION = 7; // valor de ejemplo del laboratorio

// Referencias (ya escritas)
const cuerpoPrestamos = document.querySelector("#cuerpo-prestamos");
const estadoPrestamos = document.querySelector("#estado-prestamos");
const totalPrestamos = document.querySelector("#total-prestamos");
const avisoRenovacion = document.querySelector("#aviso-renovacion");

let cuenta = null; // los datos de la cuenta, cuando lleguen

// Funciones auxiliares YA RESUELTAS
// crearFecha("2026-11-24") → <time datetime="2026-11-24">24 nov 2026</time>
function crearFecha(iso) {
  const time = document.createElement("time");
  time.dateTime = iso;
  time.textContent = new Date(`${iso}T12:00`).toLocaleDateString("es-PA", {
    day: "numeric", month: "short", year: "numeric",
  });
  return time;
}

// sumarDias("2026-11-24", 7) → "2026-12-01"
function sumarDias(iso, dias) {
  const fecha = new Date(`${iso}T12:00`); // al mediodía: evita saltos de día por la zona horaria
  fecha.setDate(fecha.getDate() + dias);
  return fecha.toISOString().slice(0, 10);
}

// TODO C1 motivoParaNoRenovar(prestamo): "" si se puede renovar, o el motivo si no.
function motivoParaNoRenovar(prestamo) {
  if (cuenta.adeudos) return "Tienes adeudos pendientes.";
  if (cuenta.multas > 0) return "Tienes multas sin pagar.";
  if (prestamo.renovaciones >= MAX_RENOVACIONES) return "Ya usaste las tres renovaciones.";
  return "";              // Se puede renovar 
}
