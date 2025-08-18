document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });

  menuButton.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
});
