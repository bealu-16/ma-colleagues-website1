// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const themeIcon = document.getElementById('themeIcon');

// Check user preference
const isDark = localStorage.getItem('darkMode') === 'true' || 
               (!('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

if (isDark) {
  document.documentElement.classList.add('dark');
  themeIcon.setAttribute('data-lucide', 'sun');
} else {
  themeIcon.setAttribute('data-lucide', 'moon');
}
lucide.createIcons();

darkModeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  const isNowDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('darkMode', isNowDark);
  themeIcon.setAttribute('data-lucide', isNowDark ? 'sun' : 'moon');
  lucide.createIcons();
});

// Contact Form Submission
document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formStatus = document.getElementById('form-status');
  formStatus.textContent = 'Sending...';

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    if (result.success) {
      formStatus.textContent = 'Message sent! Thank you.';
      document.getElementById('contact-form').reset();
    } else {
      formStatus.textContent = 'Error: ' + (result.error || 'Something went wrong');
    }
  } catch (err) {
    formStatus.textContent = 'Network error. Please try again.';
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});