// Cambiando el CSS desde JavaScript
const miEncabezado = document.querySelector('h1');
miEncabezado.style.backgroundColor = "red";
console.log(miEncabezado.style);

setTimeout(()=>miEncabezado.style.fontFamily = 'Arial',3000);
setTimeout(()=>miEncabezado.style.textTransform = 'uppercase',6000);

// Modificar o agregar una clase a un elemento
const miTarjeta = document.querySelector('.card');
miTarjeta.classList.add('miNuevaClase');


