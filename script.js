
document.addEventListener("DOMContentLoaded", function () {
  var typed = new Typed(".text", {
    strings: ["une Développeuse web Junior", "un Web Designer"],//est une liste de phrases que Typed.js va afficher successivement comme si elles étaient tapées au clavier
    typeSpeed: 100, // vitesse (en millisecondes) entre chaque lettre tapée.
    backSpeed: 100, //contrôle la vitesse à laquelle le texte est effacé avant d’afficher la phrase suivante.
    backDelay: 1000, //temps d’attente (en ms) avant que Typed.js ne commence à supprimer le texte une fois la phrase entièrement tapée.
    loop: true //indique que Typed.js recommencera à taper les phrases en boucle infinie. 
  });
});

const humberger = document.getElementById("humberger");
const navbar = document.querySelector(".navbar");

humberger.addEventListener("click", ()=>{
    navbar.classList.toggle("open")
})

