document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

   
    const imagenesFondo = {
        'bosque': "url('img/fondo-bosque.jpg')",
        'desierto': "url('img/fondo-desierto.jpg')",
        'montanas': "url('img/fondo-montañas.jpg')"
    };

    function activarPestaña(targetId) {
      
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));

      
        const botonActivo = document.querySelector(`.tab-btn[data-target="${targetId}"]`);
        const panelActivo = document.getElementById(targetId);

        if (botonActivo && panelActivo) {
            botonActivo.classList.add('active');
            panelActivo.classList.add('active');
            
            // Cambia la imagen de fondo 
            if (imagenesFondo[targetId]) {
                document.body.style.backgroundImage = imagenesFondo[targetId];
            }
        }
    }

    // receptor de eventos para los botones de las pestañas
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            activarPestaña(targetId);
        });
    });

    // detecta de qué bioma venimos desde la URL de la página principal
    const urlParams = new URLSearchParams(window.location.search);
    const biomaSeleccionado = urlParams.get('bioma');

    // activar la pestaña según la URL, si no, cargar el bosque por defecto
    if (biomaSeleccionado) {
        activarPestaña(biomaSeleccionado);
    } else {
        activarPestaña('bosque'); 
    }
});