function inicializarGaleria() {
    const galeriaDiv = document.getElementById('galeria');
    galeriaDiv.innerHTML = '';
    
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

function abrirHistorieta(id) {
    window.location.href = `historieta${id}.html`;
}

document.addEventListener('DOMContentLoaded', () => {
    inicializarGaleria();
});
