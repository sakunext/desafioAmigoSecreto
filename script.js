// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function adicionarAmigo() {
    const inputNombre = document.getElementById('nombreAmigo');
    const nombre = inputNombre.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido.');
        inputNombre.focus();
        return;
    }
    
    // Validar que el nombre no esté duplicado
    if (amigos.includes(nombre)) {
        alert('Este nombre ya está en la lista. Por favor, ingresa un nombre diferente.');
        inputNombre.focus();
        return;
    }
    
    // Agregar el nombre al array
    amigos.push(nombre);
    
    // Limpiar el campo de entrada
    inputNombre.value = '';
    inputNombre.focus();
    
    // Actualizar la visualización de la lista
    actualizarLista();
    
    // Habilitar el botón de sorteo si hay al menos 2 amigos
    actualizarBotonSorteo();
}

// Función para actualizar la visualización de la lista
function actualizarLista() {
    const listaAmigos = document.getElementById('listaAmigos');
    const mensajeVacio = document.getElementById('mensajeVacio');
    
    // Limpiar la lista actual
    listaAmigos.innerHTML = '';
    
    if (amigos.length === 0) {
        mensajeVacio.style.display = 'block';
        listaAmigos.style.display = 'none';
    } else {
        mensajeVacio.style.display = 'none';
        listaAmigos.style.display = 'block';
        
        // Crear elementos de lista para cada amigo
        amigos.forEach((amigo, index) => {
            const li = document.createElement('li');
            
            const spanNombre = document.createElement('span');
            spanNombre.className = 'nombre-amigo';
            spanNombre.textContent = amigo;
            
            const btnEliminar = document.createElement('button');
            btnEliminar.className = 'btn-eliminar';
            btnEliminar.textContent = '✕';
            btnEliminar.title = 'Eliminar amigo';
            btnEliminar.onclick = () => eliminarAmigo(index);
            
            li.appendChild(spanNombre);
            li.appendChild(btnEliminar);
            listaAmigos.appendChild(li);
        });
    }
}

// Función para eliminar un amigo de la lista
function eliminarAmigo(index) {
    amigos.splice(index, 1);
    actualizarLista();
    actualizarBotonSorteo();
    limpiarResultado();
}

// Función para habilitar/deshabilitar el botón de sorteo
function actualizarBotonSorteo() {
    const btnSortear = document.getElementById('btnSortear');
    btnSortear.disabled = amigos.length < 2;
}

// Función para realizar el sorteo aleatorio
function sortearAmigo() {
    if (amigos.length === 0) {
        alert('No hay amigos en la lista para sortear.');
        return;
    }
    
    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado con animación
    mostrarResultado(amigoSorteado);
}

// Función para mostrar el resultado del sorteo
function mostrarResultado(nombreGanador) {
    const resultado = document.getElementById('resultado');
    
    // Crear el elemento del resultado
    const divResultado = document.createElement('div');
    divResultado.className = 'resultado-ganador';
    divResultado.innerHTML = `
        <div>
            🎉 ¡El amigo secreto es! 🎉<br>
            <strong>${nombreGanador}</strong>
        </div>
    `;
    
    // Limpiar resultado anterior y mostrar el nuevo
    resultado.innerHTML = '';
    resultado.appendChild(divResultado);
    
    // Agregar efecto de confeti (opcional)
    setTimeout(() => {
        crearConfeti();
    }, 300);
}

// Función para limpiar el resultado
function limpiarResultado() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
}

// Función para crear efecto de confeti
function crearConfeti() {
    const colores = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confeti = document.createElement('div');
            confeti.style.position = 'fixed';
            confeti.style.left = Math.random() * 100 + 'vw';
            confeti.style.top = '-10px';
            confeti.style.width = '10px';
            confeti.style.height = '10px';
            confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
            confeti.style.borderRadius = '50%';
            confeti.style.pointerEvents = 'none';
            confeti.style.zIndex = '1000';
            confeti.style.animation = 'caerConfeti 3s linear forwards';
            
            document.body.appendChild(confeti);
            
            // Eliminar el confeti después de la animación
            setTimeout(() => {
                if (confeti.parentNode) {
                    confeti.parentNode.removeChild(confeti);
                }
            }, 3000);
        }, i * 100);
    }
}

// Agregar estilos CSS para la animación del confeti
const style = document.createElement('style');
style.textContent = `
    @keyframes caerConfeti {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const inputNombre = document.getElementById('nombreAmigo');
    
    // Permitir agregar amigo presionando Enter
    inputNombre.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            adicionarAmigo();
        }
    });
    
    // Enfocar el campo de entrada al cargar la página
    inputNombre.focus();
    
    // Inicializar la visualización
    actualizarLista();
    actualizarBotonSorteo();
});

// Función para reiniciar la aplicación
function reiniciarJuego() {
    amigos = [];
    actualizarLista();
    actualizarBotonSorteo();
    limpiarResultado();
    document.getElementById('nombreAmigo').focus();
}

// Agregar botón de reinicio (opcional)
function agregarBotonReinicio() {
    const container = document.querySelector('.container');
    const btnReinicio = document.createElement('button');
    btnReinicio.textContent = 'Reiniciar Juego';
    btnReinicio.style.cssText = `
        margin-top: 20px;
        padding: 10px 20px;
        background: #6c757d;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
    `;
    btnReinicio.onclick = reiniciarJuego;
    container.appendChild(btnReinicio);
}