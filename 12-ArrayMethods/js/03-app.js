// REDUCE

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// REDUCE RECIBE UNA GRAN CANTIDAD DE DATOS
// Y TE ENREGA AL FINAL UN RESULTADO

console.log("Forma principal es con arrow function");

let total = 0;
carrito.forEach(producto => total += producto.precio);

console.log(`El total es: ${total}`);


console.log("--------------------");
console.log("Pero con reduce es");

let resultado = carrito.reduce((total, producto) => total + producto.precio, 0);

console.log(`El resultado es: ${resultado}`);
