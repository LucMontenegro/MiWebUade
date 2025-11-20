document.getElementById('formulario').addEventListener('submit', function(event) {

    event.preventDefault(); 
    
    // En ésta ocación  lo realicé con queryselector para ir cambiando en las diferentes opciones disponibles.
    const nombre = document.querySelector('.Form_imput1').value.trim();
    const email = document.querySelector('.Form_imput2').value.trim();
    const asunto = document.querySelector('.Form-imput3').value.trim();
    const mensaje = document.querySelector('textarea').value.trim();

    if (nombre === '' || email === '' || asunto === '' || mensaje === '') {
        alert('Por favor, complete todos los campos del formulario.');
        return; 
    }
    
    alert('Mensaje envíado correctamente!');
    
    this.reset();
});