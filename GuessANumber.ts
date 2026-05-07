/*

À partir de l'HTML fourni, construire un jeu de "Devine le Nombre".
L'ordinateur choisit un nombre secret entre 1 et 5000. Le joueur utilise
le clavier numérique pour proposer un nombre, et reçoit un indice à chaque tentative.

Le clavier dans le HTML appelle directement handle_input avec le caractère cliqué.
Le bouton OK appelle handle_input() sans paramètre.
C'est donc une seule fonction qui gère tout : les chiffres, le clear, et la validation.

Logique du jeu :

1. Au lancement, générer un nombre secret entre 1 et 5000
   (Math.floor(Math.random() * 5000) + 1) et l'afficher dans la console avec console.log

2. Fonction handle_input (reçoit un paramètre "key" de type string) :

   - Si key est un chiffre ("0" à "9") :
       → Ajouter la valeur à la tentative actuelle et mettre à jour l'affichage

   - Si key vaut "C" :
       → Reset la tentative actuelle

   - Si key vaut "OK" :
       → Indiquer à l'aide de la div "feedback" si le nombre secret est plus petit, plus grand ou s'il a trouvé.

3. Fonction restart (branchée sur le bouton "retry") :
   - Générer un nouveau nombre secret
   - Vider les affichages : display à "_", feedback à "", attempts à ""

*/

let feedback : HTMLDivElement = document.getElementById("feedback") as HTMLDivElement;
let write : HTMLDivElement = document.getElementById("display") as HTMLDivElement;
let restart : HTMLButtonElement = document.getElementById("retry") as HTMLButtonElement;


let secret_number: number = Math.floor(Math.random() * 5000) + 1;
let current_input: string = "";
let game_over: boolean = false;
let compteur : number = 0;

console.log("Nombre secret : " + secret_number);

function handle_input(key: string) {

    if (Number(key) >= 0 && Number(key) < 10) {
        current_input = current_input + key;
        write.textContent = current_input;
    }

    if (key == "OK") {
        if (Number(current_input) > secret_number) {
            feedback.textContent = "Plus petit";
            write.textContent = current_input;
            compteur ++
        }
        if (Number(current_input) < secret_number) {
            feedback.textContent = "Plus grand";
            write.textContent = current_input;
            compteur ++
        }
        if (Number(current_input) == secret_number) {
            write.textContent = current_input;
            compteur ++
            feedback.textContent = "Vous avez trouver le nombre secret en " + compteur + " essais !";
        }
    }

    if (key == "C") {
        current_input = "_";
        write.textContent = current_input;
    }
}
restart.onclick = retry;


function retry() {

        current_input = "";
        write.textContent = "_";
        secret_number = Math.floor(Math.random() * 5000) + 1;
        console.log(secret_number);
        compteur = 0;
        feedback.textContent = "";
        game_over = false;

}  