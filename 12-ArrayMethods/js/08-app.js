// SPREAD OPERATOR 2
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

console.log("Esta forma de agregar elementos");
console.log("No modifica el arreglo original");
console.log("(Programacion funcional)");
const meses2 = [...meses, "Agosto"];

console.table(meses2);

console.log("const meses2 = [...meses1, ...meses3];");

console.log("==================================");
console.log("Adjuntar Objetos");

const producto1 = {nombre: 'Disco Duro', precio: 300};

const carrito2 = {...carrito, producto1};
console.table(carrito2);
