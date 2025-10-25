const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

// Función para activar un menú por índice
function activarMenuPorIndice(index) {
  allSideMenu.forEach(i => i.parentElement.classList.remove('active'));
  if (allSideMenu[index]) {
    allSideMenu[index].parentElement.classList.add('active');
  }
}

// Manejo de modo oscuro guardado
const switchMode = document.getElementById('switch-mode');
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

// Restaurar modo oscuro y menú activo al cargar la página
window.addEventListener('DOMContentLoaded', () => {
  // Modo oscuro
  const darkModeActive = localStorage.getItem('darkMode') === 'true';
  if (darkModeActive) {
    document.body.classList.add('dark');
    if (switchMode) switchMode.checked = true;
  } else {
    document.body.classList.remove('dark');
    if (switchMode) switchMode.checked = false;
  }

  // Manejo del menú activo
  const currentLocation = location.pathname;

  // Si está en login, forzamos índice 0 (primer menú)
  if (currentLocation === '/login') {
    activarMenuPorIndice(0);
    localStorage.setItem('activeMenuIndex', 0);
  } else {
    // Intentar recuperar índice guardado
    const activeIndex = localStorage.getItem('activeMenuIndex');
    if (activeIndex !== null) {
      activarMenuPorIndice(parseInt(activeIndex));
    } else {
      // Si no hay, buscar según href
      let found = false;
      allSideMenu.forEach((item, index) => {
        if (item.getAttribute('href') === currentLocation) {
          activarMenuPorIndice(index);
          found = true;
        }
      });
      if (!found && allSideMenu.length > 0) {
        activarMenuPorIndice(0);
      }
    }
  }

  // Restaurar estado del sidebar (visible u oculto)
  const sidebarHidden = localStorage.getItem('sidebarHidden') === 'true';
  if (sidebarHidden) {
    sidebar.classList.add('hide');
  } else {
    sidebar.classList.remove('hide');
  }
});

// Guardar índice activo al hacer clic
allSideMenu.forEach((item, index) => {
  item.addEventListener('click', function () {
    allSideMenu.forEach(i => i.parentElement.classList.remove('active'));
    this.parentElement.classList.add('active');
    localStorage.setItem('activeMenuIndex', index);
  });
});

// TOGGLE SIDEBAR y guardar estado
if(menuBar && sidebar) {
  menuBar.addEventListener('click', function () {
    sidebar.classList.toggle('hide');
    // Guardar si está oculto o no
    const isHidden = sidebar.classList.contains('hide');
    localStorage.setItem('sidebarHidden', isHidden);
  });
}

// Cambiar modo oscuro y guardar estado
if (switchMode) {
  switchMode.addEventListener('change', function () {
    if (this.checked) {
      document.body.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  });
}
