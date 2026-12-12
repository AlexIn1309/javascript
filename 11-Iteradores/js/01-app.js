// For Loop

const carrito = [
	{ nombre: 'Monitor', precio: 500 },
	{ nombre: 'Television', precio: 100 },
	{ nombre: 'Tablet', precio: 200 },
	{ nombre: 'Audifonos', precio: 300 },
	{ nombre: 'Teclado', precio: 400 },
	{ nombre: 'Celular', precio: 700 },
]

for(let i = 0; i < carrito.length; i++){
	console.log(`Nombre: ${carrito[i].nombre}`);
	console.log(`Precio: ${carrito[i].precio}`);
}
