 //let elementtelephone = document.getElementById("telephone")
 let elmentecranAccueil = document.getElementById("ecranAccueil")
 let elementecranQuiz = document.getElementById("ecranQuiz")
 let elementiconeApp = document.getElementById("iconeApp")
 
 document.getElementById("ecranAccueil").style.display = "block";
document.getElementById("ecranQuiz").style.display = "none";

 let questions = [ 
    {
 texte: "Quelle technologie a fortement marqué l’actualité ces dernières années en permettant de générer du texte, des images et du code ?",
 reponses: ["IA générative", "Blockchain", "Impression 3D", "Bluetooth"],
 reponseCorrecte: "IA générative"
},
{
texte: "Quel enjeu environnemental est régulièrement discuté dans l’actualité mondiale ?",
reponses: ["La montée du niveau des mers", "La disparition des montagnes", "La réduction de la gravité", "La baisse de l’oxygène sur Terre"],
reponseCorrecte: "La montée du niveau des mers"
},
{
texte: "Quelle organisation internationale organise les conférences sur le climat appelées COP ?",
reponses: ["ONU", "OTAN", "FIFA", "Interpol"],
reponseCorrecte: "ONU"
},
{
texte: "Quel terme désigne les informations fausses diffusées en ligne, souvent amplifiées par les réseaux sociaux ?",
reponses: ["Désinformation", "Compression", "Digitalisation", "Algorithmie"],
reponseCorrecte: "Désinformation"
},
{
texte: "Quel secteur économique est fortement transformé par l’automatisation et l’intelligence artificielle ?",
reponses: ["Le travail et l’industrie", "La gravité", "Les océans", "La météo"],
reponseCorrecte: "Le travail et l’industrie"
},
{
texte: "Quel type d’énergie est souvent présenté comme une alternative aux énergies fossiles ?",
reponses: ["Énergie renouvelable", "Charbon", "Pétrole", "Gaz naturel"],
reponseCorrecte: "Énergie renouvelable"
},
{
texte: "Quel réseau social est souvent mentionné dans les débats sur la régulation des plateformes numériques ?",
reponses: ["TikTok", "PowerPoint", "Excel", "Word"],
reponseCorrecte: "TikTok"
},
{
texte: "Quel problème économique mondial est souvent évoqué dans l’actualité ?",
reponses: ["L’inflation", "La disparition de la monnaie", "La fin des banques", "La suppression des salaires"],
reponseCorrecte: "L’inflation"
},
{
texte: "Quel type de cyberattaque consiste à bloquer un système informatique pour demander une rançon ?",
reponses: ["Ransomware", "Firewall", "Streaming", "Cloud computing"],
reponseCorrecte: "Ransomware"
},
{
texte: "Quel pays est l’un des plus grands émetteurs de CO₂ dans le monde ?",
reponses: ["Chine", "Norvège", "Portugal", "Suisse"],
reponseCorrecte: "Chine"
},
{
texte: "Quel concept désigne l’utilisation de technologies numériques dans la vie quotidienne et les entreprises ?",
reponses: ["Transformation numérique", "Fusion thermique", "Révolution agricole", "Déforestation"],
reponseCorrecte: "Transformation numérique"
},
{
texte: "Quel secteur utilise l’IA pour recommander des films ou des séries aux utilisateurs ?",
reponses: ["Plateformes de streaming", "Agriculture", "Construction", "Transport maritime"],
reponseCorrecte: "Plateformes de streaming"
},
{
texte: "Quel enjeu de société est souvent débattu avec l’IA ?",
reponses: ["Protection des données personnelles", "Couleur des écrans", "Poids des ordinateurs", "Forme des claviers"],
reponseCorrecte: "Protection des données personnelles"
},
{
texte: "Quel événement climatique extrême devient plus fréquent selon de nombreux scientifiques ?",
reponses: ["Canicules", "Chutes de météorites", "Tremblements de lune", "Tempêtes solaires locales"],
reponseCorrecte: "Canicules"
},
{
texte: "Quel domaine médical utilise l’IA pour analyser des images et aider au diagnostic ?",
reponses: ["Radiologie", "Cuisine", "Architecture", "Musique"],
reponseCorrecte: "Radiologie"
},
{
texte: "Quel terme désigne les grandes entreprises dominantes du numérique ?",
reponses: ["Big Tech", "Mega Data", "Ultra Web", "Hyper Net"],
reponseCorrecte: "Big Tech"
},
{
texte: "Quel appareil utilise souvent l’IA pour reconnaître les visages ?",
reponses: ["Smartphone", "Lampe", "Chaise", "Stylo"],
reponseCorrecte: "Smartphone"
},
{
texte: "Quel enjeu est lié à l’utilisation massive des data centers ?",
reponses: ["Consommation d’énergie", "Disparition des satellites", "Réduction de la gravité", "Baisse du vent"],
reponseCorrecte: "Consommation d’énergie"
},
{
texte: "Quel type de contenu peut être créé par l’IA et inquiéter pour les manipulations ?",
reponses: ["Deepfakes", "Podcasts", "Blogs", "Emails"],
reponseCorrecte: "Deepfakes"
},
{
texte: "Quel objectif international vise à limiter le réchauffement climatique ?",
reponses: ["Réduire les émissions de gaz à effet de serre", "Augmenter la production de charbon", "Supprimer les océans", "Créer plus de déserts"],
reponseCorrecte: "Réduire les émissions de gaz à effet de serre"
}
  ];
let indexQuestion = 0  // numéro de la question actuelle
let score = 0          // score du joueur
let elementQuestion = document.getElementById("questions")
let elementReponses = document.getElementById("reponses")
let elementSuivant = document.getElementById("suivant")
let elementResultat = document.getElementById("resultat")


function afficherQuestion() {
     
    // étape 1 : récupérer la question actuelle
    let questionActuelle = questions[indexQuestion]

    let pourcentage = (indexQuestion / questions.length) * 100
document.getElementById("progression").style.width = pourcentage + "%"

    // étape 2 : afficher son texte
    elementQuestion.textContent = questionActuelle.texte

    // étape 3 : vider les réponses
    elementReponses.innerHTML = ""
    elementResultat.innerHTML = ""

    document.getElementById("suivant").style.display = "none";

for (let i=0; i< questionActuelle.reponses.length;i++){
    let bouton = document.createElement("button")
bouton.textContent = questionActuelle.reponses[i]
elementReponses.appendChild(bouton)

bouton.addEventListener("click", function() {
let tousLesBoutons = elementReponses.querySelectorAll("button")
for (let j=0; j< tousLesBoutons.length; j++){
    tousLesBoutons[j].disabled = true
}

if(bouton.textContent=== questionActuelle.reponseCorrecte){
    score++
    elementResultat.textContent = "Bonne réponse !"
    elementResultat.style.color = "green"
}else{
    elementResultat.textContent = "Mauvaise réponse !"
    elementResultat.style.color = "red"
}
document.getElementById("suivant").style.display = "block";
})


}}

elementiconeApp.addEventListener("click", function() {
    elmentecranAccueil.style.display = "none"
    elementecranQuiz.style.display = "block"
    afficherQuestion()  // ← déplace ici
})
afficherQuestion()
elementSuivant.addEventListener("click", function() {
    indexQuestion++
if (indexQuestion < questions.length) {
    afficherQuestion()
} else {
    elementResultat.textContent = "Vous avez obtenu " + score + " / " + questions.length
    elementQuestion.textContent = "Quiz terminé !"

    
}})

