document.getElementById('formulario').addEventListener('submit', function(event){

  event.preventDefault();

  const email = document.querySelector('.form-imput1').value.trim();
  const cv = document.querySelector('.form-imput2').value.trim();

  if  (email === '' || cv === '') {
      alert('Por favor, complete todos los campos del formulario');
      return;  
  }

  alert('Mensaje envíado correctamente!');

  this.reset();
});