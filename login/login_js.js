$(document).ready(function () {

    $("#boton").click(function (event) {
        event.preventDefault(); // evita submit

        const password = $("#contraseña").val();

        // Expresión regular:
        // - al menos una letra
        // - al menos un número
        // - mínimo 10 caracteres
        const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{10,}$/;

        // Validación
        if (!regexPassword.test(password)) {
            $("#error")
                .text("Dirección de correo o contraseña equivocada.¡Intente nuevamente!")
                .show();
            return;
        }

        // Si pasa la validación
        $("#error-login").hide();

        // Redirección
        window.location.href = "./menu/menu.html";
    });

});


$(document).ready(function () {

    $("#boton").click(function () {

        const correo = $("#correo").val().trim();
        const password = $("#contraseña").val();

        // Expresión regular para correo
        const revCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Expresión regular para contraseña
        const revPassword = /^(?=.*[A-Za-z])(?=.*\d).{10,}$/;

        // Validar correo
        if (!revCorreo.test(correo)) {
            $("#error")
                .text("Dirección de correo equivocada.¡Intente nuevamente!")
                .show();
            return;
        }

        // Validar contraseña
        if (!revPassword.test(password)) {
            $("#error")
                .text("Contraseña equivocada.¡Intente nuevamente!")
                .show();
            return;
        }

        // Si todo es válido
        $("#error").hide();

        // Redirección
        window.location.href = "./menu/menu.html";
    });

});

$(document).ready(function () {
    $(".div-centro").hide().fadeIn(1000);
});
