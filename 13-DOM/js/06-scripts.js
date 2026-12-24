// Modificar texto o imagenes

const encabezado = document.querySelector('.contenido-hero h1');

// Seleccionar texto
console.log(encabezado.innerText);

// Seleccionar HTML
console.log(encabezado.innerHTML);

// Texto content
console.log(encabezado.textContent);

// MODIFICAR EL CONTENIDO DE UN TEXTO
setTimeout(()=>document.querySelector('.contenido-hero h1').textContent = 'Este es el nuevo texto', 3000);

// Modificar una imagen

//const imagen = document.querySelector('.img');

setTimeout(()=>document.querySelector('.card img').src = 'img/hacer2.jpg', 3000);
