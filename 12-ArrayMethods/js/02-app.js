// ARRAY METHOD FIND INDEX

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

for(let mes of meses)console.table(mes);

// Encontrar el indice de abril

console.log(`----------------`);
console.log(`Buscar: Abril`);

const indice = meses.findIndex((mes) => {
	return mes === 'Abril';
});

console.log(indice);

console.log(`----------------`);
console.log(`Buscar: Diciembre`);

const indice2 = meses.findIndex((mes) => {
	return mes === 'Diciembre';
});
console.log(indice2);

// Encontrar indice de un arreglo de objetos

const indiceObject = carrito.findIndex(producto => producto.precio === 100);

console.log(`----------------`);
console.log(`Buscar Productos de: $100`);

console.log(indiceObject);
