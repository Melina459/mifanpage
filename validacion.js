$(document).ready(function () {

  // VALIDACIÓN FORMULARIO CONTACTO
  $("#formulario").on("submit", function (event) {
    event.preventDefault(); // Evita el envío automático hasta validar

    // Tomo los valores de los campos
    let nombre = $("#fname").val().trim();
    let mail   = $("#lname").val().trim();
    let comentario = $("#comentario").val().trim();

    // Expresión regular para validar correo electrónico
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 1) Campos vacíos
    if (nombre === "" || mail === "" || comentario === "") {
      alert("Por favor, completá todos los campos antes de enviar.");
      return;
    }

    // 2) Validar formato de email
    if (!emailRegex.test(mail)) {
      alert("Por favor, ingresá un correo electrónico válido.");
      return;
    }

    // Si todo está correcto
    alert("¡Gracias por tu comentario sobre la serie! ✉️");

    // Limpia el formulario
    this.reset();
  });

});
