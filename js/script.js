// Le panier est une liste d'objets : { nom, prix, quantite }
let panier = [];

const corps = document.getElementById('panier-corps');
const totalEl = document.getElementById('panier-total');
const compteur = document.getElementById('compteur');

// 1. Ajouter un produit quand on clique sur "Ajouter au panier"
document.querySelectorAll('.add-to-cart').forEach(function (bouton) {
    bouton.addEventListener('click', function () {
        const nom = bouton.dataset.nom;
        const prix = Number(bouton.dataset.prix);

        const existant = panier.find(function (p) { return p.nom === nom; });
        if (existant) {
            existant.quantite++;
        } else {
            panier.push({ nom: nom, prix: prix, quantite: 1 });
        }
        afficherPanier();
    });
});

// 2. Supprimer une ligne du panier
corps.addEventListener('click', function (e) {
    if (e.target.classList.contains('delete')) {
        panier.splice(Number(e.target.dataset.index), 1);
        afficherPanier();
    }
});

// 3. Redessiner le tableau, le total et le compteur
function afficherPanier() {
    corps.innerHTML = '';
    let total = 0;
    let nbArticles = 0;

    panier.forEach(function (p, i) {
        const sousTotal = p.prix * p.quantite;
        total += sousTotal;
        nbArticles += p.quantite;

        const ligne = document.createElement('tr');
        ligne.innerHTML =
            '<td>' + p.nom + '</td>' +
            '<td>' + p.prix + ' DT</td>' +
            '<td>' + p.quantite + '</td>' +
            '<td>' + sousTotal + ' DT</td>' +
            '<td><button class="delete" data-index="' + i + '"></button></td>';
        corps.appendChild(ligne);
    });

    totalEl.textContent = total;
    compteur.textContent = nbArticles;
}

// 4. Valider la commande
document.getElementById('form-commande').addEventListener('submit', function (e) {
    e.preventDefault(); // empêche le rechargement de la page

    const succes = document.getElementById('message-succes');
    const erreur = document.getElementById('message-erreur');

    if (panier.length === 0) {
        erreur.classList.remove('is-hidden');
        succes.classList.add('is-hidden');
        return;
    }

    erreur.classList.add('is-hidden');
    succes.classList.remove('is-hidden');
    panier = [];
    afficherPanier();
    this.reset();
});