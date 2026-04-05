const toggle = document.getElementById('darkToggle');
const html = document.documentElement;


if (localStorage.getItem('darkMode') === 'enabled') {
  enableDarkMode();
}


toggle.addEventListener('change', () => {
  if (toggle.checked) {
    enableDarkMode();
  } else {
    disableDarkMode();
  }
});


function enableDarkMode() {
  html.classList.add('dark');
  toggle.checked = true;
  localStorage.setItem('darkMode', 'enabled');


  document.querySelectorAll('.bg-white').forEach(el => {
    el.style.backgroundColor = '#111827';
  });

  document.querySelector('.hero-overlay').style.backgroundColor = 'rgba(17, 24, 39, 0.7)';

  document.querySelectorAll('.text-gray-800, .text-gray-700, .text-gray-600, .text-gray-500').forEach(el => {
    el.style.color = '#f3f4f6';
  });

  document.querySelectorAll('.border-gray-300, .border-gray-200').forEach(el => {
    el.style.borderColor = '#374151';
  });

  document.querySelectorAll('input, textarea').forEach(el => {
    el.style.backgroundColor = '#1f2937';
    el.style.color = '#f3f4f6';
    el.style.borderColor = '#374151';
  });


  document.querySelectorAll('.text-blue-600, .text-blue-500, .text-blue-400').forEach(el => {
    el.style.color = '#3b82f6';
  });
}


function disableDarkMode() {
  html.classList.remove('dark');
  toggle.checked = false;
  localStorage.setItem('darkMode', 'disabled');


  document.querySelectorAll('.bg-white').forEach(el => {
    el.style.backgroundColor = '';
  });

  document.querySelector('.hero-overlay').style.backgroundColor = '';

  document.querySelectorAll('.text-gray-800, .text-gray-700, .text-gray-600, .text-gray-500').forEach(el => {
    el.style.color = '';
  });

  document.querySelectorAll('.border-gray-300, .border-gray-200').forEach(el => {
    el.style.borderColor = '';
  });

  document.querySelectorAll('input, textarea').forEach(el => {
    el.style.backgroundColor = '';
    el.style.color = '';
    el.style.borderColor = '';
  });

  document.querySelectorAll('.text-blue-600, .text-blue-500, .text-blue-400').forEach(el => {
    el.style.color = '';
  });
}