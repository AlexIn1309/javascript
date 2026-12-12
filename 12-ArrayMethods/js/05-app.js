// FIND
const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// Con un forEach

let resultado = "";
carrito.forEach((producto,indice) => {
	if(producto.nombre == "Tablet"){
		resultado = carrito[indice];
	}
});

console.log("============");
console.log("Con forEach");
console.table(resultado);

// Con un find
console.log("============");
console.log("Con find");
const resultado2 = carrito.find(producto => producto.nombre == "Teclado");
console.table(resultado2);
