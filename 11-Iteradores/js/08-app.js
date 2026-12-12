// FOR...IN
// El uso de for...in es para la iteracion sobre objetos

const automovil = {
	modelo: 'Camaro',
	year: 1967,
	motor: '6.0'
}

for(let propiedad in automovil){
	console.table(`Propiedad: ${propiedad}`);
}

console.log("----------------");

for(let [llave, valor] of Object.entries(automovil)){
	console.table(`Llave: ${llave} Valor: ${valor}`);
}
