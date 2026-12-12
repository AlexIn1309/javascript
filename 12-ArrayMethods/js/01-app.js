// VARIOS ARRAY METHODS

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// Comprobar si un valor existe en un arreglo

meses.forEach((mes) => {
	console.table(mes);
});

console.log("Array Method includes");
console.log("===================");

const resultado = meses.includes('Enero');

console.table(resultado);

console.log("===================");
console.log("En caso de necesitar revisar un objeto se usa la funcion some");

const existe = carrito.some((producto)=>{
	return producto.nombre === "Celular";
});

console.log(existe);


console.log("===================");
console.log("Tambien se escribe en una sola linea");

const existe1 = meses.some(mes =>  mes === "Jupiter");

console.log(existe1);
