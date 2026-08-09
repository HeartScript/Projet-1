//1. on selectionne le bouton et le corps de la page (body)
const bouton = document.getElementById('theme-btn');
const corpsPage = document.body;

// 2. on écrit la recette (la fonction) qui va basculer le style
function changerDeTheme(){
	// .toggle ajoute la classe "dark-mode" si elle n'y est pas, ou l'enlève si elle y est déjà.
	corpsPage.classList.toggle('dark-mode');

	// Changer le texte du bouton dynamiquement
	if(corpsPage.classList.contains('dark-mode')){
		bouton.textContent = "Passer en Mode Claire .";
	}else{
		bouton.textContent = "Passer en Mode Sombre";
	};
};

	//3. On écoute le clic sur le bouton pour lancer notre fonction
	bouton.addEventListener('click', changerDeTheme);