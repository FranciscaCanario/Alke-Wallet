$(document).ready(function () {

    // Animación de entrada
    $(".card").hide().fadeIn(1000);

    // Hover en cards
    $(".card").hover(
        function () {
            $(this).animate({ marginTop: "-10px" }, 200);
        },
        function () {
            $(this).animate({ marginTop: "0px" }, 200);
        }
    );

    // Click en botones
    $(".btn-success").click(function () {
        $(this).fadeOut(150).fadeIn(150);
    });

});
