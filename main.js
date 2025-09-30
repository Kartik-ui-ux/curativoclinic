// Smooth scroll polyfill for older browsers (optional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Toggle mobile nav menu
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// Sticky navbar shadow on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Scroll animation using Intersection Observer
const animatedElements = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

animatedElements.forEach(el => observer.observe(el));

// Dark mode toggle with localStorage
const modeToggle = document.getElementById('mode-toggle');
const body = document.body;

function setMode(mode) {
  if (mode === 'dark') {
    body.classList.add('dark');
    modeToggle.textContent = '☀️';
  } else {
    body.classList.remove('dark');
    modeToggle.textContent = '🌙';
  }
  localStorage.setItem('theme', mode);
}

// Load saved mode
const savedMode = localStorage.getItem('theme') || 'light';
setMode(savedMode);

modeToggle.addEventListener('click', () => {
  if (body.classList.contains('dark')) {
    setMode('light');
  } else {
    setMode('dark');
  }
});

// Booking form validation (simple)
const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', e => {
  e.preventDefault();

  const name = bookingForm.name.value.trim();
  const email = bookingForm.email.value.trim();
  const date = bookingForm.date.value;

  if (!name || !email || !date) {
    alert('Please fill out all required fields.');
    return;
  }

  // Simple email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  alert('Thank you for your booking request! We will contact you soon.');

  bookingForm.reset();
});