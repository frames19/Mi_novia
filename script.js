// Variables globales
let corazonesInterval;
let musicaReproduciendo = false;
let audioFadeInterval;

// Configuración inicial
document.addEventListener('DOMContentLoaded', () => {
  inicializarCorazones();
});

// Funciones principales
function abrirCarta() {
  const modal = document.getElementById("modalCarta");
  const backdrop = document.querySelector(".modal-backdrop");
  const contenidoPrincipal = document.getElementById("contenidoPrincipal");
  
  // Ocultar contenido principal y mostrar solo modal y corazones
  contenidoPrincipal.style.display = 'none';
  modal.style.display = 'block';
  backdrop.style.display = 'block';
  
  // Animación de aparición
  setTimeout(() => {
    modal.classList.add("visible");
    backdrop.style.opacity = '1';
    modal.setAttribute('aria-hidden', 'false');
  }, 10);
  
  document.body.style.overflow = 'hidden';
  
  // Reproducir música automáticamente
  reproducirMusica();
  
  // Iniciar corazones del modal
  iniciarCorazonesModal();
  
  trackEvent('Carta abierta');
}

function cerrarCarta() {
  const modal = document.getElementById("modalCarta");
  const backdrop = document.querySelector(".modal-backdrop");
  const contenidoPrincipal = document.getElementById("contenidoPrincipal");
  
  // Animación de desaparición
  modal.classList.remove("visible");
  backdrop.style.opacity = '0';
  
  // Limpiar corazones del modal
  clearInterval(corazonesInterval);
  
  // Restaurar contenido principal después de la animación
  setTimeout(() => {
    modal.style.display = 'none';
    backdrop.style.display = 'none';
    contenidoPrincipal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
  }, 500);
}

function reproducirMusica() {
  const audio = document.getElementById("musica");
  audio.currentTime = 0;
  audio.volume = 0;
  
  const playPromise = audio.play();
  
  // Fade in de la música
  audioFadeInterval = setInterval(() => {
    if (audio.volume < 0.5) {
      audio.volume += 0.05;
    } else {
      clearInterval(audioFadeInterval);
    }
  }, 100);
  
  musicaReproduciendo = true;
  
  if (playPromise !== undefined) {
    playPromise.catch(error => {
      console.log('Reproducción automática prevenida:', error);
      mostrarBotonAudio();
    });
  }
}

function controlarMusica() {
  const audio = document.getElementById("musica");
  const botonMusica = document.getElementById("botonMusica");
  
  if (musicaReproduciendo) {
    // Fade out al pausar
    clearInterval(audioFadeInterval);
    const fadeOut = setInterval(() => {
      if (audio.volume > 0.05) {
        audio.volume -= 0.05;
      } else {
        audio.pause();
        clearInterval(fadeOut);
      }
    }, 50);
    botonMusica.textContent = "🔊 Reproducir Música";
  } else {
    // Fade in al reanudar
    audio.currentTime = 0;
    const playPromise = audio.play();
    
    audioFadeInterval = setInterval(() => {
      if (audio.volume < 0.5) {
        audio.volume += 0.05;
      } else {
        clearInterval(audioFadeInterval);
      }
    }, 100);
    
    botonMusica.textContent = "🔇 Pausar Música";
    
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.log('Reproducción automática prevenida:', error);
      });
    }
  }
  
  musicaReproduciendo = !musicaReproduciendo;
}

// Efectos visuales
function crearCorazon(x = null, y = -30, esModal = false) {
  const corazon = document.createElement("img");
  corazon.src = "assets/heart.png";
  corazon.classList.add("heart");
  corazon.alt = "Corazón flotante";
  
  const posX = x !== null ? x : Math.random() * window.innerWidth;
  corazon.style.left = `${posX}px`;
  corazon.style.top = `${y}px`;
  
  const duracion = Math.random() * 3 + 2;
  const tamaño = Math.random() * 15 + 10;
  const opacidad = Math.random() * 0.7 + 0.3;
  const delay = Math.random() * 2;
  
  corazon.style.width = `${tamaño}px`;
  corazon.style.opacity = opacidad;
  corazon.style.animationDuration = `${duracion}s`;
  corazon.style.animationDelay = `${delay}s`;
  corazon.style.animationName = esModal ? 'fallModal' : 'fall';
  corazon.style.zIndex = '1005'; // Mayor que todo

  document.body.appendChild(corazon);

  setTimeout(() => {
    if (corazon.parentNode) {
      corazon.remove();
    }
  }, (duracion + delay) * 1000);
}

function inicializarCorazones() {
  const cantidad = 30;
  for (let i = 0; i < cantidad; i++) {
    setTimeout(() => crearCorazon(), i * 300);
  }
}

function iniciarCorazonesModal() {
  // Limpiar intervalo anterior si existe
  clearInterval(corazonesInterval);
  
  // Lanzar primeros corazones inmediatamente
  for (let i = 0; i < 5; i++) {
    const x = Math.random() * window.innerWidth;
    crearCorazon(x, -30, true);
  }
  
  // Configurar intervalo para corazones continuos
  corazonesInterval = setInterval(() => {
    const x = Math.random() * window.innerWidth;
    crearCorazon(x, -30, true);
  }, 300);
}

function mostrarBotonAudio() {
  const botonAudio = document.createElement("button");
  botonAudio.textContent = "Activar música";
  botonAudio.className = "boton-musica";
  botonAudio.onclick = () => {
    reproducirMusica();
    botonAudio.remove();
  };
  
  document.querySelector('.modal-content').appendChild(botonAudio);
}

// Utilidades
function trackEvent(eventName) {
  console.log(`Evento registrado: ${eventName}`);
}