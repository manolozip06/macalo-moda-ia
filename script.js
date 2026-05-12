function mostrarSeleccion() {

    let tipo = document.getElementById("tipo").value;
    let talla = document.getElementById("talla").value;
    let color = document.getElementById("color").value;

    document.getElementById("resultado").innerHTML =
        "Seleccionaste un " + tipo +
        " talla " + talla +
        " color " + color;
}

function cambiarColor() {

    let color = document.getElementById("color").value;

    let overlay = document.getElementById("overlay");

    overlay.style.backgroundColor = color;
}

function cambiarPrenda() {

    let tipo = document.getElementById("tipo").value;

    let imagen = document.getElementById("prendaImagen");

    let overlay = document.getElementById("overlay");

    if (tipo === "camiseta") {

        imagen.src = "camiseta.png";

        overlay.style.maskImage = "url('camiseta.png')";
        overlay.style.webkitMaskImage = "url('camiseta.png')";

    } else {

        imagen.src = "pantalon.png";

        overlay.style.maskImage = "url('pantalon.png')";
        overlay.style.webkitMaskImage = "url('pantalon.png')";
    }
}