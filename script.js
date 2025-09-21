// Configuración de partículas
const particleCount = 50;
const particles = [];

// Función para crear partículas de fondo
function createParticles() {
    const container = document.getElementById('particles');
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Posición aleatoria
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Tamaño aleatorio
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Duración de animación aleatoria
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(particle);
        particles.push(particle);
    }
}

// Función para crear flores adicionales cuando se hace clic
function createExtraFlower() {
    const flower = document.createElement('div');
    flower.innerHTML = `
        <div style="position: relative; width: 60px; height: 60px;">
            <div style="
                width: 20px; 
                height: 20px; 
                background: radial-gradient(circle, #f39c12, #e67e22); 
                border-radius: 50%; 
                position: absolute; 
                top: 50%; 
                left: 50%; 
                transform: translate(-50%, -50%); 
                z-index: 10;
            "></div>
            <div style="
                width: 25px; 
                height: 40px; 
                background: linear-gradient(145deg, #ffd32a, #f39c12); 
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; 
                position: absolute; 
                top: 20%; 
                left: 50%; 
                transform: translate(-50%, -50%);
            "></div>
            <div style="
                width: 25px; 
                height: 40px; 
                background: linear-gradient(145deg, #ffd32a, #f39c12); 
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; 
                position: absolute; 
                top: 20%; 
                left: 50%; 
                transform: translate(-50%, -50%) rotate(60deg);
            "></div>
            <div style="
                width: 25px; 
                height: 40px; 
                background: linear-gradient(145deg, #ffd32a, #f39c12); 
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; 
                position: absolute; 
                top: 20%; 
                left: 50%; 
                transform: translate(-50%, -50%) rotate(120deg);
            "></div>
            <div style="
                width: 25px; 
                height: 40px; 
                background: linear-gradient(145deg, #ffd32a, #f39c12); 
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; 
                position: absolute; 
                top: 20%; 
                left: 50%; 
                transform: translate(-50%, -50%) rotate(180deg);
            "></div>
            <div style="
                width: 25px; 
                height: 40px; 
                background: linear-gradient(145deg, #ffd32a, #f39c12); 
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; 
                position: absolute; 
                top: 20%; 
                left: 50%; 
                transform: translate(-50%, -50%) rotate(240deg);
            "></div>
            <div style="
                width: 25px; 
                height: 40px; 
                background: linear-gradient(145deg, #ffd32a, #f39c12); 
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; 
                position: absolute; 
                top: 20%; 
                left: 50%; 
                transform: translate(-50%, -50%) rotate(300deg);
            "></div>
        </div>
    `;
    
    flower.classList.add('extra-flower');
    flower.style.left = Math.random() * (window.innerWidth - 60) + 'px';
    flower.style.top = '0px';
    
    document.body.appendChild(flower);
    
    // Remover la flor después de la animación
    setTimeout(() => {
        if (flower.parentNode) {
            flower.parentNode.removeChild(flower);
        }
    }, 3000);
}

// Función para mostrar modal personalizado
function showCustomModal(title, message) {
    const modal = document.getElementById('customModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalButton = document.getElementById('modalButton');
    
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    
    modal.style.display = 'flex';
    
    // Cerrar modal al hacer clic en el botón
    modalButton.onclick = function() {
        closeCustomModal();
    };
    
    // Cerrar modal al hacer clic en el overlay
    modal.querySelector('.modal-overlay').onclick = function() {
        closeCustomModal();
    };
    
    // Crear pétalos que caen en el modal
    setTimeout(() => {
        createModalPetals();
    }, 500);
}

// Función para cerrar modal personalizado
function closeCustomModal() {
    const modal = document.getElementById('customModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.classList.add('modal-closing');
    
    setTimeout(() => {
        modal.style.display = 'none';
        modalContent.classList.remove('modal-closing');
    }, 400);
}

// Función para crear pétalos en el modal
function createModalPetals() {
    const modal = document.getElementById('customModal');
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.innerHTML = ['🌼', '🌻', '💛', '✨'][Math.floor(Math.random() * 4)];
            petal.style.position = 'absolute';
            petal.style.fontSize = Math.random() * 15 + 15 + 'px';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.top = '-20px';
            petal.style.zIndex = '1001';
            petal.style.pointerEvents = 'none';
            petal.style.animation = 'fadeInAndFall 3s ease-out forwards';
            
            modal.appendChild(petal);
            
            setTimeout(() => {
                if (petal.parentNode) {
                    petal.parentNode.removeChild(petal);
                }
            }, 3000);
        }, i * 150);
    }
}
function animateHeart() {
    const heart = document.querySelector('.heart');
    heart.style.transform = 'scale(1.5)';
    heart.style.color = '#e74c3c';
    
    setTimeout(() => {
        heart.style.transform = 'scale(1)';
        heart.style.color = '#d63031';
    }, 300);
}

// Función para mostrar mensaje oculto
function showHiddenMessage() {
    const hiddenMessage = document.getElementById('hiddenMessage');
    hiddenMessage.classList.add('show');
}

// Función para crear efecto de lluvia de pétalos
function createPetalRain() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.innerHTML = '🌼';
            petal.style.position = 'fixed';
            petal.style.fontSize = Math.random() * 20 + 20 + 'px';
            petal.style.left = Math.random() * window.innerWidth + 'px';
            petal.style.top = '-50px';
            petal.style.zIndex = '20';
            petal.style.pointerEvents = 'none';
            petal.style.animation = 'fadeInAndFall 4s ease-out forwards';
            
            document.body.appendChild(petal);
            
            setTimeout(() => {
                if (petal.parentNode) {
                    petal.parentNode.removeChild(petal);
                }
            }, 4000);
        }, i * 200);
    }
}

// Función para cambiar colores del fondo
function changeBackgroundColors() {
    const body = document.body;
    const colors = [
        'linear-gradient(135deg, #ffeaa7, #fab1a0, #fdcb6e)',
        'linear-gradient(135deg, #ffb3ba, #ffdfba, #ffffba)',
        'linear-gradient(135deg, #ffd93d, #6bcf7f, #4d9de0)',
        'linear-gradient(135deg, #ff9a9e, #fecfef, #fecfef)'
    ];
    
    let currentIndex = 0;
    setInterval(() => {
        currentIndex = (currentIndex + 1) % colors.length;
        body.style.background = colors[currentIndex];
    }, 5000);
}

// Función para hacer las flores interactivas
function makeFlowersInteractive() {
    const flowers = document.querySelectorAll('.flower');
    
    flowers.forEach((flower, index) => {
        flower.addEventListener('click', () => {
            // Animación de la flor clickeada
            flower.style.transform = 'scale(1.2) rotate(360deg)';
            flower.style.transition = 'transform 0.8s ease';
            
            // Crear flores extras
            for (let i = 0; i < 3; i++) {
                setTimeout(() => createExtraFlower(), i * 200);
            }
            
            // Volver al tamaño normal
            setTimeout(() => {
                flower.style.transform = 'scale(1) rotate(0deg)';
            }, 800);
            
            // Animar corazón
            animateHeart();
        });
        
        // Efecto hover adicional
        flower.addEventListener('mouseenter', () => {
            flower.style.filter = 'brightness(1.2) drop-shadow(0 0 20px #ffd32a)';
        });
        
        flower.addEventListener('mouseleave', () => {
            flower.style.filter = 'none';
        });
    });
}

// Función principal del botón mágico
function setupMagicButton() {
    const magicButton = document.getElementById('magicButton');
    let clickCount = 0;
    
    magicButton.addEventListener('click', () => {
        clickCount++;
        
        // Efecto visual del botón
        magicButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            magicButton.style.transform = 'scale(1)';
        }, 150);
        
        // Acciones según el número de clics
        switch (clickCount) {
            case 1:
                createPetalRain();
                magicButton.textContent = '✨ ¡Más magia! ✨';
                showHiddenMessage();
                break;
            case 2:
                // Crear múltiples flores
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => createExtraFlower(), i * 100);
                }
                magicButton.textContent = '💛 ¡Eres increíble! 💛';
                break;
            case 3:
                createPetalRain();
                createPetalRain();
                magicButton.textContent = '🌻 ¡Te amo! 🌻';
                // Mensaje especial con modal personalizado
                setTimeout(() => {
                    showCustomModal(
                        '💛 ¡Eres mi everything, Mafer! 💛',
                        '¡Cada día contigo es como estar en un jardín lleno de flores amarillas!'
                    );
                }, 1000);
                break;
            default:
                // Reiniciar
                clickCount = 0;
                magicButton.textContent = '✨ Haz clic para más flores ✨';
                createExtraFlower();
        }
    });
}

// Función para música de fondo (opcional)
function addAmbientSounds() {
    // Esta función podría expandirse para incluir sonidos suaves
    // Por ahora, solo agregamos efectos visuales rítmicos
    setInterval(() => {
        const flowers = document.querySelectorAll('.flower');
        flowers.forEach((flower, index) => {
            setTimeout(() => {
                flower.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    flower.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }, 8000);
}

// Función para agregar mensajes aleatorios
function addRandomMessages() {
    const messages = [
        "💛 Eres mi sol, Mafer 💛",
        "🌻 Mi amor eterno, Mafer 🌻",
        "✨ Luz de mi vida, Mafer ✨",
        "🌼 Mi flor favorita, Mafer 🌼",
        "💫 Mi estrella, Mafer 💫"
    ];
    
    setInterval(() => {
        const message = messages[Math.floor(Math.random() * messages.length)];
        const messageDiv = document.createElement('div');
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '20px';
        messageDiv.style.right = '20px';
        messageDiv.style.background = 'rgba(255, 255, 255, 0.9)';
        messageDiv.style.padding = '10px 20px';
        messageDiv.style.borderRadius = '25px';
        messageDiv.style.fontSize = '14px';
        messageDiv.style.fontWeight = 'bold';
        messageDiv.style.color = '#d63031';
        messageDiv.style.zIndex = '100';
        messageDiv.style.animation = 'fadeInAndFall 3s ease-out forwards';
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 3000);
    }, 10000);
}

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌻 Página de flores amarillas cargada con amor 💛');
    
    // Inicializar todas las funciones
    createParticles();
    makeFlowersInteractive();
    setupMagicButton();
    changeBackgroundColors();
    addAmbientSounds();
    
    // Mostrar mensaje aleatorio después de 5 segundos
    setTimeout(() => {
        addRandomMessages();
    }, 5000);
    
    // Efecto de entrada
    setTimeout(() => {
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'scale(1)';
    }, 500);
});

// Configuración inicial del contenedor
document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'scale(0.9)';
    container.style.transition = 'all 1s ease';
});

// Efecto especial para el 21 de septiembre
function specialDateEffect() {
    const today = new Date();
    const targetDate = new Date('2025-09-21');
    
    if (today.toDateString() === targetDate.toDateString()) {
        // Efecto especial si es el día exacto
        setTimeout(() => {
            createPetalRain();
            setTimeout(() => {
                showCustomModal(
                    '🌻 ¡Feliz 21 de Septiembre, Mafer! 🌻',
                    'Este día es especial porque es para ti, mi amor. Eres mi flor amarilla favorita 💛'
                );
            }, 2000);
        }, 3000);
    }
}

// Ejecutar efecto especial
document.addEventListener('DOMContentLoaded', specialDateEffect);