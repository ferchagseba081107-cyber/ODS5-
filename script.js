// Menú con desplazamiento suave

const enlaces = document.querySelectorAll('nav a');

enlaces.forEach(enlace => {

    enlace.addEventListener('click', function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));

        destino.scrollIntoView({

            behavior:'smooth'

        });

    });

});


// Formulario

const formulario = document.querySelector("form");

formulario.addEventListener("submit",function(e){

    e.preventDefault();

    alert("✅ Tu mensaje fue enviado correctamente.");

    formulario.reset();

});


// Animación de aparición

const elementos = document.querySelectorAll(".card");

const mostrar = () =>{

    elementos.forEach(card=>{

        const posicion = card.getBoundingClientRect().top;

        const pantalla = window.innerHeight;

        if(posicion < pantalla-100){

            card.classList.add("visible");

        }

    });

}

window.addEventListener("scroll",mostrar);

mostrar();

// Botón subir

const botonArriba = document.getElementById("arriba");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

botonArriba.style.display="block";

}else{

botonArriba.style.display="none";

}

});

botonArriba.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});