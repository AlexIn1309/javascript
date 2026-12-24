// GENERAR HTML DESDE JAVASCRIPT

// createElement permite generar nuevos elementos en el DOM
const miEnlace = document.createElement('A'); // se escribe en mayusculas

// Agregar el texto a mostrar del enlace
miEnlace.textContent = "mi nuevo enlace";

// Agregar referencia al enlace
miEnlace.href = '/nuevo-enlace';

console.log(miEnlace);

// Seleccionamos navegacion de navbar

const navegando = document.querySelector('.navegacion');
// AppendChild agrega el elemento al final de los hermanos
navegando.appendChild(miEnlace);
const hermano = navegando.children[2];

const miNuevoEnlace = document.createElement('A'); // se escribe en mayusculas
miNuevoEnlace.textContent = "mi otro enlace";
// Agregar atributos al enlace elemento
miNuevoEnlace.setAttribute('data-enlace','nuevo-enlace');;
// Agregar una clase al enlace elemento
miNuevoEnlace.classList.add('Ultima-clase-agregada');
// InsertBefore requiere dos argumentos (elemento, donde estara)
navegando.insertBefore(miNuevoEnlace,hermano);


// CREANDO UN CARD DESDE JAVASCRIPT
// Parrafo 1
const parrafo1 = document.createElement('P');
parrafo1.textContent = 'Concierto';
parrafo1.classList.add('categoria','concierto');

// Parrafo 2
const parrafo2 = document.createElement('P');
parrafo2.textContent = 'Concierto k-pop';
parrafo2.classList.add('Titulo');

// Parrafo 3
const parrafo3 = document.createElement('P');
parrafo3.textContent = '$900 por persona';
parrafo3.classList.add('precio');

// Crear div con la clase info
const miInformacion = document.createElement('div');

miInformacion.classList.add('info');
// Apendizamos los parrafos al div
miInformacion.appendChild(parrafo1);
miInformacion.appendChild(parrafo2);
miInformacion.appendChild(parrafo3);

// imagen para agregar a nuestro div
const miImagen = document.createElement('img');
miImagen.src='img/hacer2.jpg';
miImagen.alt='Esta es mi imagen';


// Generamos el card para el DOM
const miTarjeta = document.createElement('div');
miTarjeta.classList.add('card');

// Asignar la imagen al div
miTarjeta.appendChild(miImagen);
// Asignar los parrafos al div
miTarjeta.appendChild(miInformacion);

// Colocar en el html
const miContenedor = document.querySelector('.hacer .contenedor-cards');

miContenedor.insertBefore(miTarjeta,miContenedor.children[0]);
