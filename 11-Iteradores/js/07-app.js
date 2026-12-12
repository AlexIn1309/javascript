// FOR...OF

const pendientes = ["tarea", "Proyecto", "EstudiarJS"]

const carrito = [
	{ nombre: 'Monitor', precio: 500 },
	{ nombre: 'Television', precio: 100 },
	{ nombre: 'Tablet', precio: 200 },
	{ nombre: 'Audifonos', precio: 300 },
	{ nombre: 'Teclado', precio: 400 },
	{ nombre: 'Celular', precio: 700 },
]

console.log("---------------");
console.log("For...Of de Pendientes");

for(let elemento of pendientes){
	console.table(`Pendientes: ${elemento}`);
}
console.log("---------------");
console.log("For...Of de Carrito");


for(let producto of carrito){
	console.table(`Productos: ${producto.nombre}`);
}
