// script.js

// =====================================
// BANNER ROTATIVO AUTOMÁTICO
// =====================================

let slideIndex = 0;

mostrarSlides();

function mostrarSlides(){

  // Seleciona todos os slides
  let slides = document.getElementsByClassName("slide");

  // Esconde todos os slides
  for(let i = 0; i < slides.length; i++){

    slides[i].style.display = "none";

  }

  // Passa para o próximo slide
  slideIndex++;

  // Reinicia quando chegar ao último
  if(slideIndex > slides.length){

    slideIndex = 1;

  }

  // Mostra slide atual
  slides[slideIndex - 1].style.display = "block";

  // Tempo da troca automática
  setTimeout(mostrarSlides, 3000);

}