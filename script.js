// Wait until the DOM is fully loaded before attaching event listeners.
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('.theme-toggle');

  // Toggle the `dark` class on the body element when the button is clicked.
  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });

  // Optionally, remember the user's preference using localStorage so that
  // subsequent visits retain the selected theme.  Uncomment the following
  // block to enable persistence.
  /*
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark') {
    document.body.classList.add('dark');
  }
  toggleButton.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
  */
});