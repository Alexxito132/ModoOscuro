const boton = document.getElementById('modoOscuro');
const cuerpo = document.body;


const modoGuardado = localStorage.getItem('modo');

if (modoGuardado === 'oscuro') {
  cuerpo.classList.add('oscuro');
}


boton.addEventListener('click', () => {
  cuerpo.classList.toggle('oscuro');


  if (cuerpo.classList.contains('oscuro')) {
    localStorage.setItem('modo', 'oscuro');
  } else {
    localStorage.setItem('modo', 'claro');
  }
});
