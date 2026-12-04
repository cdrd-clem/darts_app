// Les règles de chaque mode, affichées dans l'appli (bouton "Règles").
// Pour modifier un texte, il suffit de le changer ici : rien d'autre à toucher.
//
// Chaque mode : un titre, puis des sections { heading, lines } (une ligne = une puce).

export const RULES = {
    caps: {
        title: "Caps",
        sections: [
            {
                heading: "Principe",
                lines: [
                    "Premier tour : chaque joueur lance 3 fléchettes. La somme des points est son capital de départ.",
                    "Ensuite, 16 contrats se jouent dans l'ordre : 20, Couleurs, 19, Suite, 18, Triple, 17, 57, 16, Double, 15, Côte à côte, 14, Diagonale, 13, Bull.",
                    "À chaque tour, tu lances 3 fléchettes pour réussir le contrat en cours.",
                ],
            },
            {
                heading: "Réussite et échec",
                lines: [
                    "Contrat réussi : les points du contrat s'ajoutent à ton capital.",
                    "Contrat raté : ton capital est divisé par 2, arrondi à l'entier supérieur.",
                ],
            },
            {
                heading: "Les contrats",
                lines: [
                    "20, 19... 13 et Bull : seules les fléchettes sur ce numéro comptent.",
                    "Double / Triple : on additionne uniquement les fléchettes dans un double / un triple.",
                    "Couleurs : 3 fléchettes de la même couleur (le Bull est vert, le double Bull est rouge).",
                    "Suite : 3 numéros qui se suivent.",
                    "Côte à côte : 3 numéros voisins sur la cible.",
                    "Diagonale : un secteur, le secteur opposé et le Bull.",
                    "57 : totaliser 57 points.",
                ],
            },
            {
                heading: "Fin de partie",
                lines: ["Après le dernier contrat, le plus gros capital gagne. En cas d'égalité, tous les ex æquo gagnent."],
            },
        ],
    },

    cricket: {
        title: "Cricket",
        sections: [
            {
                heading: "Principe",
                lines: [
                    "Les numéros en jeu sont 15, 16, 17, 18, 19, 20 et le Bull. Dans le Cricket personnalisé, ce sont ceux que tu as choisis.",
                    "Une volée = 3 fléchettes. Seules les fléchettes sur un numéro en jeu comptent.",
                ],
            },
            {
                heading: "Fermer un numéro",
                lines: [
                    "Il faut 3 marques pour fermer un numéro : un simple en donne 1, un double 2, un triple 3.",
                    "Marques : / = 1, X = 2, ⓧ = fermé.",
                ],
            },
            {
                heading: "Marquer des points",
                lines: [
                    "Quand tu as fermé un numéro, chaque touche en plus rapporte des points (valeur du numéro x multiplicateur), tant qu'au moins un adversaire ne l'a pas fermé.",
                    "Si tous tes adversaires l'ont fermé, ce numéro ne rapporte plus rien.",
                ],
            },
            {
                heading: "Victoire",
                lines: [
                    "Le premier qui a fermé tous les numéros et qui a au moins autant de points que chaque adversaire gagne.",
                    "Si tu as tout fermé mais qu'un adversaire a plus de points, la partie continue : il faut marquer plus.",
                ],
            },
        ],
    },

    x01: {
        title: "301 / 501",
        sections: [
            {
                heading: "Principe",
                lines: [
                    "Chaque joueur part de 301 ou 501 points et les retire à chaque fléchette.",
                    "Le premier qui arrive à 0 pile gagne.",
                ],
            },
            {
                heading: "Bust",
                lines: [
                    "Si une volée te ferait passer sous 0, la volée est annulée : ton score revient à ce qu'il était avant, et le tour passe au suivant.",
                ],
            },
            {
                heading: "Double-out (option)",
                lines: [
                    "Oui : il faut finir sur un double. Le double Bull (50) compte.",
                    "En double-out, rester à 1 est impossible à finir : c'est un bust. Finir à 0 sur un simple ou un triple aussi.",
                    "Non : on finit à 0 pile avec n'importe quelle fléchette.",
                ],
            },
            {
                heading: "Aide à la sortie",
                lines: ["Quand une fin en 3 fléchettes ou moins est possible, l'appli propose une combinaison (« Pour finir : T20, 2, D20 »). Elle se met à jour à chaque fléchette."],
            },
        ],
    },

    clock: {
        title: "Around the Clock",
        sections: [
            {
                heading: "Principe",
                lines: [
                    "Chaque joueur doit toucher les numéros 1, 2, 3... jusqu'à 20, puis le Bull, dans l'ordre.",
                    "Une fléchette sur ton numéro cible te fait avancer, et tu peux enchaîner dans la même volée : 1 puis 2 puis 3.",
                    "Une fléchette ailleurs ne compte pas.",
                ],
            },
            {
                heading: "Victoire",
                lines: ["Le premier qui touche le Bull (simple ou double) gagne, dès cette fléchette."],
            },
            {
                heading: "Doubles et triples (option)",
                lines: [
                    "Comptent comme un simple : un double ou un triple fait avancer d'un seul numéro.",
                    "Font avancer de 2 ou 3 : un double te fait avancer de 2 numéros, un triple de 3. On ne dépasse jamais le Bull : il faut toujours le toucher pour gagner.",
                ],
            },
        ],
    },

    shanghai: {
        title: "Shanghai",
        sections: [
            {
                heading: "Principe",
                lines: [
                    "Au tour 1, la cible est le 1, au tour 2 le 2, et ainsi de suite.",
                    "Tu marques la valeur des fléchettes qui touchent la cible (un triple 4 vaut 12). Les autres fléchettes ne comptent pas.",
                ],
            },
            {
                heading: "Le Shanghai",
                lines: ["Si tu touches un simple, un double et un triple de la cible dans la même volée (dans n'importe quel ordre), tu gagnes immédiatement."],
            },
            {
                heading: "Fin de partie",
                lines: [
                    "Après le dernier tour (7 ou 20 selon l'option), le meilleur score gagne.",
                    "En cas d'égalité, tous les ex æquo gagnent.",
                ],
            },
        ],
    },

    baseball: {
        title: "Baseball",
        sections: [
            {
                heading: "Principe",
                lines: [
                    "La partie se joue en manches (9 par défaut, ou 6 ou 3). À la manche N, la cible est le numéro N.",
                    "Chaque fléchette sur la cible rapporte des points : simple 1, double 2, triple 3.",
                ],
            },
            {
                heading: "Fin de partie",
                lines: [
                    "Après la dernière manche, le meilleur score gagne.",
                    "En cas d'égalité, tous les ex æquo gagnent.",
                ],
            },
        ],
    },
};