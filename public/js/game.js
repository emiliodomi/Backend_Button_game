// Button Game - Lógica del Lado del Cliente

document.addEventListener('DOMContentLoaded', () => {
  // Elementos del DOM
  const nombreInput = document.getElementById('nombre');
  const btnGuardar = document.getElementById('btnGuardar');
  const top10Container = document.getElementById('top10');

  // Cargar top 10 al iniciar
  cargarTop10();

  // Guardar nueva puntuación
  btnGuardar.addEventListener('click', async () => {
    const nombre = nombreInput.value.trim();
    
    // Validar nombre (client-side: asegurar que sea string y tenga 1-4 caracteres)
    if (typeof nombre !== 'string' || nombre.length < 1 || nombre.length > 4) {
      alert('El nombre debe tener entre 1 y 4 caracteres');
      return;
    }
    
    // Obtener puntuación actual (por ahora usaremos un valor por defecto)
    // En un juego real, esto vendría de la mecánica del juego
    const puntos = parseInt(localStorage.getItem('ultPuntuacion') || '0') || 0;
    
    try {
      const respuesta = await fetch('http://localhost:3000/api/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre, score: puntos }),
      });
      
      const datos = await respuesta.json();
      
      if (respuesta.ok) {
        alert('¡Puntuación guardada! ✅');
        nombreInput.value = '';
        cargarTop10();
      } else {
        alert('Error: ' + (datos.error || 'Unknown error'));
      }
    } catch (error) {
      alert('Error de conexión con el servidor');
      console.error(error);
    }
  });

  // Función para cargar el top 10
  async function cargarTop10() {
    try {
      const respuesta = await fetch('http://localhost:3000/api/top10');
      const datos = await respuesta.json();
      
      if (datos.top && datos.top.length > 0) {
        renderizarTop10(datos.top);
      } else {
        top10Container.innerHTML = '<div class="no-scores">Aún no hay puntuaciones</div>';
      }
    } catch (error) {
      console.error('Error al cargar top 10:', error);
      top10Container.innerHTML = '<div class="no-scores">Error al cargar puntuaciones</div>';
    }
  }

  // Renderizar el top 10 en la UI
  function renderizarTop10(top10) {
    if (top10.length === 0) {
      top10Container.innerHTML = '<div class="no-scores">Aún no hay puntuaciones</div>';
      return;
    }
    
    let html = '';
    top10.forEach((entry, index) => {
      const nombre = entry.nombre || '---';
      const score = entry.score || 0;
      html += `<div class="top-entry">
        <span>${index + 1}. ${nombre}</span>
        <span>${score} pts</span>
      </div>`;
    });
    
    top10Container.innerHTML = html;
  }
});