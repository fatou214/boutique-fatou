// Quand on clique sur le bouton d’accueil → redirige vers la page des articles
document.addEventListener("DOMContentLoaded", function() {
  const bouton = document.getElementById("btn-decouvrir");

  // Vérifie si le bouton existe (seulement sur la page d’accueil)
  if (bouton) {
    bouton.addEventListener("click", () => {
      // Animation rapide avant redirection
      bouton.textContent = "Chargement...";
      bouton.style.backgroundColor = "#ff8fa3";

      setTimeout(() => {
        window.location.href = "articles.html"; // redirection
      }, 800); // après 0.8 seconde
    });
  }
});
