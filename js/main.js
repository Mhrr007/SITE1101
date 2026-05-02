const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('active');
  });
}

const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.site-footer p');
if (footerText) {
  footerText.textContent = `© ${currentYear} Omar Maharramli. Built with HTML, CSS, and JavaScript.`;
}
