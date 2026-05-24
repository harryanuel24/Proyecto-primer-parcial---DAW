document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    // cambio de pestaña
    function activarPestaña(targetId) {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));

    // Busca el botón y el panel segun el ID
        const botonActivo = document.querySelector(`.tab-btn[data-target="${targetId}"]`);
        const panelActivo = document.getElementById(targetId);

        //Si existen, marcarlos como activos
        if (botonActivo && panelActivo) {
            botonActivo.classList.add('active');
            panelActivo.classList.add('active');
        }
    }

    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            activarPestaña(targetId);
        });
    });

    // se encarga de leer el url y activar la pestaña correspondiente 
    // tambien lee el modo, lo valida y muestra la pestaña que corresponde.
    const urlParams = new URLSearchParams(window.location.search);
    const modoSeleccionado = urlParams.get('modo');
    if (modoSeleccionado) {
        activarPestaña(modoSeleccionado);
    }
});