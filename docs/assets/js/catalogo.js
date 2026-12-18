/* catalogo.js · Integrante B · catalogo.html
   Construye la tabla «Colección General» desde data/catalogo.json.
   Completa los TODO en orden, con la guía abierta (E02). */

// TODO B1 Referencias (ya escritas)
const cuerpoCatalogo = document.querySelector("#cuerpo-catalogo");
const estadoCatalogo = document.querySelector("#estado-catalogo");

// B2 Función auxiliar YA RESUELTA: una celda <td> con su texto y, si se indica, su atributo headers.
//   crearCeldaLibro("Jon Duckett")                → <td>Jon Duckett</td>
//   crearCeldaLibro(1, "lib-3 ej-sala")           → <td headers="lib-3 ej-sala">1</td>
function crearCeldaLibro(texto, headers) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (headers) td.setAttribute("headers", headers);
  return td;
}

// TODO B3 crearFilaLibro(libro, numero): un <tr> igual a los del Laboratorio 3.
function crearFilaLibro(libro, numero) {

}

// TODO B4 cargarCatalogo(): fetch, estados de carga y error, y las filas en la tabla.
async function cargarCatalogo() {

}

// TODO B5 Quita las barras de la línea siguiente cuando cargarCatalogo esté escrita.
// cargarCatalogo();
