// FOREACH

const pendientes = ["tarea", "Proyecto", "EstudiarJS"]

pendientes.forEach((elemento, indice) => {
	console.log(`elemento: ${elemento} - ${indice}`);
});

// OTRA FORMA DE CREAR UN ARROW FUNCTION DE FOREACH ES

console.log("------");
console.log("Una linea de Arrow Function");
pendientes.forEach(elemento => console.log(elemento));

const carrito = [
	{ nombre: 'Monitor', precio: 500 },
	{ nombre: 'Television', precio: 100 },
	{ nombre: 'Tablet', precio: 200 },
	{ nombre: 'Audifonos', precio: 300 },
	{ nombre: 'Teclado', precio: 400 },
	{ nombre: 'Celular', precio: 700 },
]

console.log("------");
console.log("Uso de la arrow function forEach");
// for each solamente itera los elementos
carrito.forEach(elemento => console.log(`producto: ${elemento.nombre} - $${elemento.precio}`));

console.log("------");
console.log("Uso de la arrow function MAP");
// MAP GENERA UN ARREGLO NUEVO MAPEADO
const nuevoArreglo = carrito.map(elemento => console.log(`producto: ${elemento.nombre} - $${elemento.precio}`));
