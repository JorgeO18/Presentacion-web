// Función para iniciar la exposición
function iniciarExposicion() {
    // Obtener los nombres de los inputs
    const nombre1 = document.getElementById('nombre1').value.trim();
    const nombre2 = document.getElementById('nombre2').value.trim();
    const nombre3 = document.getElementById('nombre3').value.trim();
    const nombre4 = document.getElementById('nombre4').value.trim();
    
    // Actualizar los nombres en las secciones (solo si tienen valor)
    document.getElementById('persona1-nombre').textContent = nombre1;
    document.getElementById('persona2-nombre').textContent = nombre2;
    document.getElementById('persona3-nombre').textContent = nombre3;
    document.getElementById('persona4-nombre').textContent = nombre4;
    
    // Ocultar portada y mostrar contenido
    document.getElementById('portada').classList.add('oculto');
    document.getElementById('contenido').classList.remove('oculto');
    
    // Scroll suave al inicio del contenido
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Función para mostrar una sección específica
function mostrarSeccion(index) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => {
        seccion.classList.remove('activa');
    });
    
    // Mostrar la sección seleccionada
    secciones[index].classList.add('activa');
    
    // Actualizar botones de navegación
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Scroll suave a la sección
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Función para volver a la portada
function volverPortada() {
    document.getElementById('contenido').classList.add('oculto');
    document.getElementById('portada').classList.remove('oculto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Permitir navegación con teclado (flechas)
let seccionActual = 0;
const totalSecciones = 4;

document.addEventListener('keydown', function(e) {
    const contenido = document.getElementById('contenido');
    
    // Solo si el contenido está visible
    if (!contenido.classList.contains('oculto')) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            seccionActual = (seccionActual + 1) % totalSecciones;
            mostrarSeccion(seccionActual);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            seccionActual = (seccionActual - 1 + totalSecciones) % totalSecciones;
            mostrarSeccion(seccionActual);
        }
    }
    
    // Tecla Escape para volver a la portada
    if (e.key === 'Escape') {
        volverPortada();
    }
});

// Inicializar: mostrar la primera sección al cargar
window.addEventListener('load', function() {
    // La primera sección ya está activa por defecto
    seccionActual = 0;
});

// Permitir Enter en los inputs para iniciar
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('.nombre-input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                iniciarExposicion();
            }
        });
    });
});

