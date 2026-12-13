// CONCAT Permite unir dos arreglos
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];
const meses2 = ['Agosto', 'Septiembre'];
const meses3 = ['Octubre', 'Noviembre', 'Diciembre'];

console.log("Manera funcion concat");
// En esta funcion, al agregar una coma "," Se puede seguir agregando más arreglos
const resultado = meses.concat(meses2, meses3);
console.table(resultado);

console.log("=============");

// spread operator
console.log("Manera sp read operator ...");
const resultado2 = [...meses, ...meses2, ...meses3];
console.table(resultado2);

console.log("Finalmente se puede agregar otro elemento de manera directa");
// En esta funcion, al agregar una coma "," Se puede seguir agregando más arreglos
const resultado3 = [...meses, ...meses2, ...meses3, "Elemento extra"];
console.table(resultado3);
// NOTA: Al elemento extra no se le debe de agregar el spread operator

console.log("=============");
