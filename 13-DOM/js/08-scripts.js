// TRAVERSING THE DOM

const navegando = document.querySelector('.navegacion');

console.log(navegando.childNodes); // Los SALTOS DE LINEA sera la division entre todos los elementos que trae
console.log(navegando.children); // Pero children trae un arreglo de los elementos HMTL

// Para acceder a los elementos de estos hijos es como un arreglo
const tarjeta = document.querySelector('.card');
misHijos = tarjeta.children[1];
console.log(misHijos);
// Modificar texto de un hijo
setTimeout(()=>tarjeta.children[1].children[1].textContent = 'Modificando texto',2000);

// Modificar una imagen
setTimeout(()=>tarjeta.children[0].src = 'img/hacer2.jpg',4000);

// NAVEGAR HACIA EL PADRE
console.log(tarjeta.parentElement);

// Modificar clase del padre
const elementoPadre = tarjeta.parentElement;
elementoPadre.classList.add('NuevaClasePadre');
console.log(tarjeta.parentElement);

// Ademas se pueden seleccionar hermano dentro de un mismo padre
console.log(tarjeta.nextElementSibling);
const tarjetaHermnao = tarjeta.nextElementSibling.nextElementSibling;

// Modificar Texto de hermano
setTimeout(()=>tarjetaHermnao.children[1].children[1].textContent = 'Tarjeta hermano',5000);

// Finalmente se puede seleccionar un hermano anterior
const tarjetaHermnaoAnterior = tarjetaHermnao.previousElementSibling;

// Pero al final de todo existe la forma de obtener
// El primer elemento hijo con
const primerHijo = navegando.firstElementChild;
console.log(primerHijo);
// Y el ultimo elemento hijo
const ultimoHijo = navegando.lastElementChild;
console.log(ultimoHijo);
