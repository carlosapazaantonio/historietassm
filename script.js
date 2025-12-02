const historietas = [
    {
        id: 1,
        titulo: "El Viaje del Río",
        nombre: "El Viaje del Río - San Mateo de Huanchor",
        descripcion: "Descubre cómo los niños de San Mateo se convirtieron en guardianes del ambiente",
        imagenes: [
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%201%20%284%29.png-TwRj3kIdu4dj65UhVu3rsC1uZfOFb0.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%202%20%281%29.png-jTCp4NyswmbLRowVpUnip9mjdUgiTY.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%203.png-TFWxWZlidNwyQXlfGXqG2NJQ1EE8CL.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%204.png-hGSu2QJyA7ag8pJlJWb5T6xvGf42y0.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%205.png-XuKWm0LQ1RvC3rU3g1vsF3c8VAEQ5B.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%206.png-EBUHJjIOxcql2At4b9G4q1SjFwdtJB.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%207.png-STt3wYWfwr8YlTa5iAIhUAS8Xca33y.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%208.png-p21zIGFFG2GLVdZrgPMkPHyv7B5vQw.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%209.png-T3L9CwdRaVz50Seehw11f2FxznQ2O4.jpeg',
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ecena%2010.png-98fw859vbSRtfRvWJgAUUfZRe93brZ.jpeg'
        ],
        mensajes: [
            'Escena 1: ¡San Mateo es bonito, pero hay basura!',
            'Escena 2: Los perros buscan comida entre los desperdicios',
            'Escena 3: Don Pepe contamina el río sin darse cuenta',
            'Escena 4: El río pide ayuda desesperadamente',
            'Escena 5: La maestra enseña sobre cuidado ambiental',
            'Escena 6: La comunidad se moviliza con carteles',
            'Escena 7: Niños y adultos recolectan desechos',
            'Escena 8: ¡El camión de limpieza funciona!',
            'Escena 9: ¡Nuestro río está limpio y feliz!',
            'Escena 10: Mensaje final: ¡Tú puedes hacer la diferencia!'
        ]
    },
    {
        id: 2,
        titulo: "Juntos por un San Mateo Limpio",
        nombre: "Juntos por un San Mateo Limpio",
        descripcion: "Una reflexión sobre cómo todos podemos cuidar nuestro pueblo",
        imagenes: [
            // Aquí irán las URLs de las 9 imágenes de la historieta 2
            '/historieta-2-escena-1.jpg',
            '/historieta-2-escena-2.jpg',
            '/historieta-2-escena-3.jpg',
            '/historieta-2-escena-4.jpg',
            '/historieta-2-escena-5.jpg',
            '/historieta-2-escena-6.jpg',
            '/historieta-2-escena-7.jpg',
            '/historieta-2-escena-8.jpg',
            '/historieta-2-escena-9.jpg'
        ],
        mensajes: [
            'Escena 1: El inicio de una nueva aventura',
            'Escena 2: Descubriendo el problema',
            'Escena 3: La comunidad se reúne',
            'Escena 4: Planificando la solución',
            'Escena 5: ¡Manos a la obra!',
            'Escena 6: El trabajo en equipo',
            'Escena 7: Viendo los resultados',
            'Escena 8: ¡Qué diferencia hace la unión!',
            'Escena 9: San Mateo brilla nuevamente'
        ]
    },
    {
        id: 3,
        titulo: "San Mateo, San Mateo Feliz",
        nombre: "San Mateo, San Mateo Feliz",
        descripcion: "Celebrando a nuestro pueblo y su hermoso futuro",
        imagenes: [
            // Aquí irán las URLs de las 9 imágenes de la historieta 3
            '/historieta-3-escena-1.jpg',
            '/historieta-3-escena-2.jpg',
            '/historieta-3-escena-3.jpg',
            '/historieta-3-escena-4.jpg',
            '/historieta-3-escena-5.jpg',
            '/historieta-3-escena-6.jpg',
            '/placeholder.svg?height=500&width=800',
            '/placeholder.svg?height=500&width=800',
            '/placeholder.svg?height=500&width=800'
        ],
        mensajes: [
            'Escena 1: Nuestro pueblo despierta',
            'Escena 2: Historias de esperanza',
            'Escena 3: Niños sembrando futuro',
            'Escena 4: Naturaleza recuperada',
            'Escena 5: Familias reunidas',
            'Escena 6: Celebrando juntos',
            'Escena 7: Nuevas amistades',
            'Escena 8: El futuro es prometedor',
            'Escena 9: ¡San Mateo siempre será feliz!'
        ]
    }
];

// Estado global
let historiataActual = null;
let imagenActual = 0;
let musicaActivada = false;

// Elementos del DOM
const galeriaContainer = document.getElementById('galeria-container');
const carruselContainer = document.getElementById('carrusel-container');
const imagenCarrusel = document.getElementById('imagen-carrusel');
const paginaActual = document.getElementById('pagina-actual');
const barraProgreso = document.getElementById('barra-progreso');
const infoTexto = document.getElementById('info-texto');
const musicaFondo = document.getElementById('musica-fondo');

// Inicializar la galería con tarjetas dinámicas
function inicializarGaleria() {
    const galeriaDiv = document.querySelector('.galeria');
    galeriaDiv.innerHTML = ''; // Limpiar galería
    
    historietas.forEach((historieta) => {
        const card = document.createElement('div');
        card.className = 'historieta-card';
        card.onclick = () => abrirHistorieta(historieta.id);
        
        card.innerHTML = `
            <div class="historieta-contenido">
                <div class="historieta-numero">Historieta ${historieta.id}</div>
                <h2>${historieta.titulo}</h2>
                <p>${historieta.descripcion}</p>
                <div class="boton-entrar">Entra y Lee</div>
            </div>
        `;
        
        galeriaDiv.appendChild(card);
    });
}

// Inicializar música de fondo
function inicializarMusica() {
    if (!musicaActivada) {
        musicaActivada = true;
    }
}

// Abrir historieta por ID
function abrirHistorieta(id) {
    historietaActual = historietas.find(h => h.id === id);
    if (!historietaActual) return;
    
    inicializarMusica();
    imagenActual = 0;
    galeriaContainer.style.display = 'none';
    carruselContainer.style.display = 'flex';
    carruselContainer.classList.remove('carrusel-oculto');
    
    document.querySelector('.titulo-historieta').textContent = historietaActual.nombre;
    document.querySelector('.indicador-paginas').innerHTML = 
        `<span id="pagina-actual">1</span> / ${historietaActual.imagenes.length}`;
    
    cargarImagen();
}

// Volver a galería
function volverAGaleria() {
    galeriaContainer.style.display = 'block';
    carruselContainer.classList.add('carrusel-oculto');
    imagenActual = 0;
    historietaActual = null;
}

// Cargar imagen actual
function cargarImagen() {
    if (!historietaActual) return;
    
    if (imagenActual >= 0 && imagenActual < historietaActual.imagenes.length) {
        imagenCarrusel.src = historietaActual.imagenes[imagenActual];
        paginaActual.textContent = imagenActual + 1;
        actualizarBarraProgreso();
        actualizarInfo();
    }
}

// Actualizar barra de progreso
function actualizarBarraProgreso() {
    if (!historietaActual) return;
    
    const porcentaje = ((imagenActual + 1) / historietaActual.imagenes.length) * 100;
    barraProgreso.style.width = porcentaje + '%';
}

// Actualizar información
function actualizarInfo() {
    if (!historietaActual) return;
    
    infoTexto.textContent = historietaActual.mensajes[imagenActual];
}

// Siguiente imagen
function imagenSiguiente() {
    if (!historietaActual) return;
    
    if (imagenActual < historietaActual.imagenes.length - 1) {
        imagenActual++;
        cargarImagen();
    }
}

// Anterior imagen
function imagenAnterior() {
    if (!historietaActual) return;
    
    if (imagenActual > 0) {
        imagenActual--;
        cargarImagen();
    }
}

// Navegación con teclado
document.addEventListener('keydown', (e) => {
    if (!carruselContainer.classList.contains('carrusel-oculto')) {
        if (e.key === 'ArrowRight') imagenSiguiente();
        if (e.key === 'ArrowLeft') imagenAnterior();
    }
});

// Inicializar la página
document.addEventListener('DOMContentLoaded', () => {
    inicializarGaleria();
});
