// ELIMINAR ELEMENTOS DEL DOM
const primerEnlace = document.querySelector('a');
console.log(primerEnlace);


const SegundoEnlace = document.querySelector('a');
setTimeout(()=>primerEnlace.remove(),1000);
console.log('Ya no existe el elemento');

// Eliminar desde el padre

const navegando = document.querySelector('.navegacion');
navegando.removeChild(navegando.children[2]);
