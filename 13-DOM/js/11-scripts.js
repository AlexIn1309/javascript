// Ejemplo Avanzado DOM y JavaScript

const btnFlotante = document.querySelector('.btn-flotante');
const footer = document.querySelector('.footer');

// Definir la funcion antes de llamarla
const mostrarOcultarFooter = () => {
	footer.classList.toggle('activo');
	// Se puede auto llamar al boton que presionaste con this
	btnFlotante.classList.toggle('activo');
	//this.classList.toggle('activo');
	console.log('cliqueaste');
	// modificar texto
	btnFlotante.textContent = btnFlotante.classList.contains('activo') ? 'X Cerrar' : 'Idioma y Moneda';
}

// EVENTO QUE ESCUCHA
btnFlotante.addEventListener('click',mostrarOcultarFooter);



