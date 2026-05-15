t searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const moviesGrid = document.getElementById('moviesGrid');
const trailerModal = document.getElementById('trailerModal');
const bookingModal = document.getElementById('bookingModal');
const closeBtns = document.querySelectorAll('.close');
const trailerFrame = document.getElementById('trailerFrame');
const bookingForm = document.getElementById('bookingForm');
const ticketsInput = document.getElementById('tickets');
const totalPriceSpan = document.getElementById('totalPrice');
let currentMoviePrice = 0;

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    filterMovies(searchTerm, getActiveGenre());
});

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const genre = btn.dataset.filter;
        const searchTerm = searchInput.value.toLowerCase();
        filterMovies(searchTerm, genre);
    });
});

function getActiveGenre() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'all';
}

function filterMovies(searchTerm, genre) {
    const movies = document.querySelectorAll('.movie-card');
    
    movies.forEach(movie => {
        const title = movie.querySelector('h3').textContent.toLowerCase();
        const movieGenre = movie.dataset.genre.toLowerCase();
        
        const matchesSearch = title.includes(searchTerm);
        const matchesGenre = genre === 'all' || movieGenre.includes(genre.toLowerCase());
        
        if (matchesSearch && matchesGenre) {
            movie.style.display = 'block';
            movie.style.animation = 'fadeInUp 0.5s ease';
        } else {
            movie.style.display = 'none';
        }
    });
}

// Trailer functionality
document.querySelectorAll('.btn-trailer').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const trailerUrl = btn.dataset.trailer;
        trailerFrame.src = trailerUrl;
        trailerModal.style.display = 'block';
    });
});

// Booking functionality
document.querySelectorAll('.btn-book').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const movieId = btn.dataset.movieId;
        const movieCard = btn.closest('.movie-card');
        const movieTitle = movieCard.querySelector('h3').textContent;
        const moviePrice = parseFloat(movieCard.querySelector('.price').textContent.replace('$', ''));
        
        currentMoviePrice = moviePrice;
        document.getElementById('movieId').value = movieId;
        document.getElementById('movieTitle').textContent = movieTitle;
        updateTotalPrice();
        bookingModal.style.display = 'block';
    });
});

// Update total price when number of tickets changes
ticketsInput.addEventListener('change', updateTotalPrice);

function updateTotalPrice() {
    const tickets = parseInt(ticketsInput.value) || 0;
    const total = tickets * currentMoviePrice;
    totalPriceSpan.textContent = total.toFixed(2);
}

// Close modals
closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        trailerModal.style.display = 'none';
        bookingModal.style.display = 'none';
        if (trailerFrame.src) {
            trailerFrame.src = '';
        }
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === trailerModal) {
        trailerModal.style.display = 'none';
        trailerFrame.src = '';
    }
    if (e.target === bookingModal) {
        bookingModal.style.display = 'none';
    }
});

// Handle booking form submission
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const movieId = document.getElementById('movieId').value;
    const movieTitle = document.getElementById('movieTitle').textContent;
    const showtime = document.getElementById('showtime').value;
    const tickets = document.getElementById('tickets').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const totalPrice = totalPriceSpan.textContent;
    
    if (!showtime) {
        alert('Please select a showtime');
        return;
    }
    
    // Create booking object
    const booking = {
        movieId: movieId,
        movieTitle: movieTitle,
        showtime: showtime,
        tickets: tickets,
        name: name,
        email: email,
        phone: phone,
        totalPrice: totalPrice,
        bookingDate: new Date().toISOString()
    };
    
    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Show success message
    alert(`Booking confirmed!\n\nMovie: ${movieTitle}\nShowtime: ${showtime}\nTickets: ${tickets}\nTotal: $${totalPrice}\n\nA confirmation email has been sent to ${email}`);
    
    // Reset form and close modal
    bookingForm.reset();
    bookingModal.style.display = 'none';
    
    // Reset tickets to 1
    ticketsInput.value = 1;
    updateTotalPrice();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.movie-card, .showtime-card, .offer-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Newsletter subscription
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    if (email) {
        alert(`Thank you for subscribing with ${email}! You'll receive our latest updates.`);
        e.target.reset();
    }
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
});

// Showtime selection
document.querySelectorAll('.btn-showtime').forEach(btn => {
    btn.addEventListener('click', () => {
        const showtimeCard = btn.closest('.showtime-card');
        const showtime = showtimeCard.querySelector('.showtime-time').textContent;
        alert(`Selected showtime: ${showtime}\nPlease browse movies and book your tickets!`);
        document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Display user's bookings count (optional)
function displayBookingCount() {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const bookingCount = bookings.length;
    if (bookingCount > 0) {
        console.log(`You have ${bookingCount} active booking(s)`);
    }
}

// Call on load
displayBookingCount();

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        trailerModal.style.display = 'none';
        bookingModal.style.display = 'none';
    }
});
