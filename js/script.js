// Seleccionamos la barra de navegación

const header = document.getElementById("header");


// Detectamos cuando el usuario hace scroll

window.addEventListener("scroll", function(){

    if(window.scrollY > 50){

        header.style.backgroundColor = "#264653";

    } else {

        header.style.backgroundColor = "transparent";

    }

});