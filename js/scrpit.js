//  E4-M2 Ejercicio: "Añadiendo Interactividad al Formulario"
// document.getElementById("contactForm").addEventListener("submit", function (event) {
//     event.preventDefault(); // Evita recargar la página

//     // Obtener valores el trim sirve para eliminar espacios sobrantes para una mejor validació
//     const nombre = document.getElementById("nombre").value.trim();
//     const telefono = document.getElementById("telefono").value.trim();
//     const red = document.getElementById("red").value.trim();
//     const pais = document.getElementById("pais").value.trim();
//     const ciudad = document.getElementById("ciudad").value.trim();
//     const mensaje = document.getElementById("mensaje").value.trim();
//     const confirmacion = document.getElementById("confirmacion").checked;

//     const resultado = document.getElementById("resultado");

//     // Validación de datos
//     if (!nombre || !telefono || !red || !pais || !ciudad || !mensaje || !confirmacion) {
//         resultado.textContent = "Por favor completa todos los campos antes de enviar.";
//         resultado.style.color = "red";
//     } else {
//         resultado.textContent = "¡Gracias por tu mensaje! Nos pondremos en contacto pronto.";
//         resultado.style.color = "green";
//         document.getElementById("contactForm").reset(); // reset limpia el formulario
//     }
// });



// E5-M2 Ejercicio: "Dinamismo y Efectos Visuales"
// VALIDACIÓN DEL FORMULARIO CON JQUERY

$("#contactForm").on("submit", function (event) {
    event.preventDefault();

    // Obtener valores con jQuery
    const nombre = $("#nombre").val().trim();
    const telefono = $("#telefono").val().trim();
    const red = $("#red").val().trim();
    const pais = $("#pais").val().trim();
    const ciudad = $("#ciudad").val().trim();
    const mensaje = $("#mensaje").val().trim();
    const confirmacion = $("#confirmacion").is(":checked");

    const resultado = $("#resultado");

    if (!nombre || !telefono || !red || !pais || !ciudad || !mensaje || !confirmacion) {
        resultado.html("Por favor completa todos los campos antes de enviar.")
                 .css("color", "red");
    } else {
        resultado.html("¡Gracias por tu mensaje! Nos pondremos en contacto pronto.")
                 .css("color", "green");

        $("#contactForm")[0].reset(); 
    }
});

// SMOOTH SCROLL PARA LOS ENLACES DEL MENÚ
$("nav a").on("click", function (event) {
    event.preventDefault();

    const destino = $(this).attr("href");

    $("html, body").animate(
        {
            scrollTop: $(destino).offset().top
        },
        800 // duración en milisegundos (0.8 segundos)
    );
});
