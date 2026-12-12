// EVERY
const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
];


// Todos los elementos de un arreglo deben de cumplir la condicion

console.log("TODOS DEBEN DE CUMPLIR LA MISMA CONDICION PARA OBTENER TRUE");
const resultado = carrito.every(producto => producto.precio > 100);
console.table(resultado);

console.log("En cambio some es menos estricto");
const resultado2 = carrito.some(producto => producto.precio > 100);
console.table(resultado2);
