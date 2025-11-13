// ======= MENU RESPONSIVE =======
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

// Cerrar menú al seleccionar link (mejora usabilidad móvil)
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    if (navLinks.classList.contains('show')) navLinks.classList.remove('show');
  });
});

// ======= ANIMACIÓN TARJETAS EN SCROLL =======
const cards = document.querySelectorAll('.card');

function showOnScroll() {
  const trigger = window.innerHeight * 0.85;
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < trigger) card.classList.add('visible');
  });
}
window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', () => {
  showOnScroll();
  // Añadir fade-in a bloques importantes
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
});

// ======= VALIDACIÓN FORMULARIO =======
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = (document.getElementById('nombre')||{}).value?.trim();
    const email = (document.getElementById('email')||{}).value?.trim();
    const mensaje = (document.getElementById('mensaje')||{}).value?.trim();

    if (!nombre || !email || !mensaje) {
      alert('Por favor completá todos los campos antes de enviar.');
      return;
    }

    // Simulación de envío, mostrar confirmación al usuario.
    alert('¡Gracias! Tu mensaje fue enviado correctamente. Responderemos al correo indicado.');
    form.reset();
  });
}
