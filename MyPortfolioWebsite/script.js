
// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', function (event) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Navbar background on scroll

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Footer year update

const footerText = document.querySelector('footer p');

if (footerText) {
  footerText.textContent =
    `© ${new Date().getFullYear()} Subhiksha. Designed with creativity.`;
}
