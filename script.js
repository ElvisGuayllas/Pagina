// Inicialización
let selectedStars = 5;
const initialReviews = [
    { name: 'María G.', stars: 5, text: 'Excelente servicio en White Plains. Mi cocina quedó impecable. Muy profesionales.' },
    { name: 'Carlos R.', stars: 5, text: 'Llegaron puntuales y dejaron todo brillante. Altamente recomendado.' },
    { name: 'Laura M.', stars: 5, text: 'El baño nunca había estado tan limpio. Buen precio por servicio premium.' }
];

function loadReviews() {
    const container = document.getElementById('testimonialsContainer');
    const reviews = JSON.parse(localStorage.getItem('reviews')) || initialReviews;
    
    container.innerHTML = reviews.map(review => `
        <div class="testimonial">
            <div class="stars-display">${'★'.repeat(review.stars)}${'☆'.repeat(5-review.stars)}</div>
            <p>"${review.text}"</p>
            <div class="testimonial-author">${review.name}</div>
        </div>
    `).join('');
}

function initStars() {
    const stars = document.querySelectorAll('#stars i');
    
    stars.forEach(star => {
        star.addEventListener('click', () => {
            selectedStars = parseInt(star.dataset.value);
            stars.forEach((s, index) => {
                if (index < selectedStars) {
                    s.classList.add('fas', 'active');
                    s.classList.remove('far');
                } else {
                    s.classList.add('far');
                    s.classList.remove('fas', 'active');
                }
            });
        });
    });
}

document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reviewerName').value.trim();
    const text = document.getElementById('reviewText').value.trim();
    
    if (!name || !text) {
        alert('Por favor completa todos los campos');
        return;
    }
    
    const newReview = { name, stars: selectedStars, text };
    let reviews = JSON.parse(localStorage.getItem('reviews')) || initialReviews;
    reviews.unshift(newReview);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    loadReviews();
    document.getElementById('reviewForm').reset();
    selectedStars = 5;
    initStars();
    
    alert('¡Gracias por tu reseña! Se publicó correctamente.');
});

// Menú hamburguesa
document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        target?.scrollIntoView({ behavior: 'smooth' });
        document.querySelector('.nav-menu')?.classList.remove('active');
    });
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    loadReviews();
    initStars();
});
    