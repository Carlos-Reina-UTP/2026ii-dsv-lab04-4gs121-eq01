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

}

// TODO C2 crearFilaPrestamo(prestamo, indice): un <tr> con seis celdas y el botón «Renovar».
function crearFilaPrestamo(prestamo, indice) {

}

// TODO C3 pintarPrestamos(): coloca las filas y actualiza el total.
function pintarPrestamos() {

}

// TODO C4 UN solo manejador "click" en cuerpoPrestamos para todos los «Renovar».


// TODO C5 cargarPrestamos(): fetch y estados, igual que el catálogo.
async function cargarPrestamos() {

}

// TODO C6 Quita las barras de la línea siguiente cuando cargarPrestamos esté escrita.
// cargarPrestamos();
