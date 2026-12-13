// GET ELEMENT BY CLASS NAME / SELECCIONAR ELEMENTOS POR SU CLASE

const header = document.getElementsByClassName("header");

console.log(header);


const hero = document.getElementsByClassName("hero");
console.log(hero);

// si las clases existen mas de una vez
const contenedores = document.getElementsByClassName("contenedor");
console.log(contenedores);


// Si una clase no existe

const noExiste = document.getElementsByClassName("noExiste");
console.log("Esto retorna un arreglo vacio o elemento vacio");
console.log(contenedores);


