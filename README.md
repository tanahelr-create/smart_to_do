# smart_to_do
html et js 


Gemini a dit
C'est le projet idéal pour pratiquer la manipulation du DOM (Document Object Model) et la gestion de tableaux en JavaScript. Pour rendre cela plus intéressant qu'une simple liste, voici un sujet structuré comme un vrai cahier des charges.

Sujet : Le Gestionnaire de Tâches "Smart To-Do"
L'objectif : Créer une interface permettant de lister des tâches, de les marquer comme terminées et de les filtrer par priorité.

1. La Structure des Données (Le modèle)
Avant de coder, imagine comment sera représentée une tâche. En JavaScript, au lieu d'une struct C++, on utilise un objet. Chaque tâche devrait avoir :

Un ID unique (ex: Date.now()).

Un Texte (la description de la tâche).

Une Priorité (Basse, Moyenne, Haute).

Un Statut (booléen : true pour fait, false pour à faire).

2. Fonctionnalités à implémenter (Ton défi)
A. L'ajout dynamique
Un champ texte et un menu déroulant pour la priorité.

Quand tu cliques sur "Ajouter", la tâche doit apparaître dans la liste sans recharger la page.

Défi technique : Empêcher l'ajout si le champ texte est vide.

B. L'interaction (Le "Check")
Chaque tâche affichée doit avoir une case à cocher ou un bouton "Fait".

Si la tâche est marquée comme faite, son texte doit apparaître barré ou changer de couleur.

Défi technique : Utiliser les classes CSS (ex: .completed { text-decoration: line-through; }) pour changer l'apparence.

C. Le filtrage (La partie logique)
Ajoute trois boutons en haut de la liste : "Toutes", "Terminées", "À faire".

Défi technique : Utiliser la fonction JavaScript .filter() pour masquer ou afficher les tâches correspondantes dans ton tableau.

3. Les étapes conseillées pour toi
HTML : Crée ton formulaire (input, select, bouton) et une <ul> vide avec un ID.

JS (Stockage) : Crée un tableau vide let mesTaches = [];.

JS (Fonction Ajout) : Écris une fonction qui récupère les valeurs des inputs, crée un objet tâche, et l'ajoute au tableau.

JS (Fonction Affichage) : Crée une fonction render() qui parcourt ton tableau et génère le HTML à l'intérieur de ta <ul>.

CSS : Ajoute des couleurs différentes selon la priorité (Rouge pour Haute, Vert pour Basse).

