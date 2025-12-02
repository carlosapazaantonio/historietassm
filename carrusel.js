let historiataActual = null;
let imagenActual = 0;

const imagenCarrusel = document.getElementById('imagen-carrusel');
const paginaActual = document.getElementById('pagina-actual');
const barraProgreso = document.getElementById('barra-progreso');
const infoTexto = document.getElementById('info-texto');

function obtenerHistorieta(id) {
    return historietas.find(h => h.id === id);
}

function inicializarCarrusel(id) {
    historiataActual = obtenerHistorieta(id);
    if (!historiataActual) {
        window.location.href = 'index.html';
        return;
    }
    
    imagenActual = 0;
    document.querySelector('.titulo-historieta').textContent = historiataActual.nombre;
    document.querySelector('.indicador-paginas').innerHTML = 
        `<span id="pagina-actual">1</span> / ${historiataActual.imagenes.length}`;
    
    cargarImagen();
}

function cargarImagen() {
    if (!historiataActual) return;
    
    if (imagenActual >= 0 && imagenActual < historiataActual.imagenes.length) {
        imagenCarrusel.src = historiataActual.imagenes[imagenActual];
        document.getElementById('pagina-actual').textContent = imagenActual + 1;
        actualizarBarraProgreso();
        actualizarInfo();
    }
}

function actualizarBarraProgreso() {
    if (!historiataActual) return;
    const porcentaje = ((imagenActual + 1) / historiataActual.imagenes.length) * 100;
    barraProgreso.style.width = porcentaje + '%';
}

function actualizarInfo() {
    if (!historiataActual) return;
    infoTexto.textContent = historiataActual.mensajes[imagenActual];
}

function imagenSiguiente() {
    if (!historiataActual) return;
    if (imagenActual < historiataActual.imagenes.length - 1) {
        imagenActual++;
        cargarImagen();
    }
}

function imagenAnterior() {
    if (!historiataActual) return;
    if (imagenActual > 0) {
        imagenActual--;
        cargarImagen();
    }
}

function volverAGaleria() {
    window.location.href = 'index.html';
}

// Navegación con teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') imagenSiguiente();
    if (e.key === 'ArrowLeft') imagenAnterior();
});
