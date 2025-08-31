/**
 * TEST D'EMBAUCHE COMPLÉTÉ
 * Candidat : Berkane chemseddine
 * Date : 31-08-2025
 * Temps passé : 2h
 */



/**
 * TEST D'EMBAUCHE - DÉVELOPPEUR JAVASCRIPT/NODE.JS
 * Système de Gestion de Commandes Dentaires
 * 
 * Temps estimé : 2-3 heures
 * Points : 100 points au total
 * 
 * CONSIGNES :
 * - Complétez les fonctions manquantes
 * - Respectez les structures de données fournies
 * - Utilisez les bonnes pratiques JavaScript
 * - Gérez les cas d'erreur
 * - Commentez votre code
 */

// ===== STRUCTURES DE DONNÉES =====

class Article {
    constructor() {
        this._id = null;
        this.Lot = '';
        this.Libelle = '';
        this.Type = 0; // 0: Amovible, 1: Dento, 2: Implanto, 3: Autre
        this.Material = 0; // 0: Titane, 1: Chrome Cobalt, 2: Zircone, 3: Autre
        this.Statut = 10; // 10: Reception_cde, 20: Design, 30: Validation_design, etc.
        this.PU_HT = 0;
        this.Qte = 1;
        this.Remise = 0;
        this.Commentaire = '';
        this.Connectics = [];
        this.Dents = [];
    }
}

class Client {
    constructor() {
        this._id = '';
        this.Nom = '';
        this.Prenom = '';
        this.Societe = '';
        this.Email = '';
        this.Telephone = '';
        this.Adresse = {
            Adr1: '',
            Adr2: '',
            CP: '',
            Ville: '',
            Pays: 'France'
        };
    }
}

class Commande {
    constructor() {
        this._id = 0;
        this.Reference = '';
        this.Date = new Date();
        this.Date_livraison = null;
        this.Date_expedition = null;
        this.Ref_client = '';
        this.CommentaireClient = '';
        this.client = new Client();
        this.articles = [];
        this.Montant_HT = 0;
        this.Statut = 'active'; // active, annule, livre
    }
}

// ===== DONNÉES DE TEST =====
let commandes = [];
let clients = [];
let nextCommandeId = 1001;

// Initialisation des données de test
function initTestData() {
    // Clients de test
    clients = [
        {
            _id: 'CLI001',
            Nom: 'Martin',
            Prenom: 'Jean',
            Societe: 'Cabinet Dentaire Martin',
            Email: 'j.martin@cabinet-martin.fr',
            Telephone: '0123456789',
            Adresse: {
                Adr1: '123 Rue de la Santé',
                Adr2: '',
                CP: '75014',
                Ville: 'Paris',
                Pays: 'France'
            }
        },
        {
            _id: 'CLI002',
            Nom: 'Dubois',
            Prenom: 'Marie',
            Societe: 'Clinique Dubois',
            Email: 'm.dubois@clinique-dubois.fr',
            Telephone: '0987654321',
            Adresse: {
                Adr1: '456 Avenue des Dents',
                Adr2: 'Étage 2',
                CP: '69000',
                Ville: 'Lyon',
                Pays: 'France'
            }
        }
    ];

    // Commandes de test
    commandes = [
        {
            _id: 1001,
            Reference: 'SPW-1001',
            Date: new Date('2025-01-15'),
            Date_livraison: new Date('2025-01-25'),
            Date_expedition: new Date('2025-01-24'),
            Ref_client: 'PAT001',
            CommentaireClient: 'Urgence - Patient VIP',
            client: clients[0],
            articles: [
                {
                    _id: 'CIC1',
                    Lot: 'CIC11001_1',
                    Libelle: 'Couronne Implanto Céramo',
                    Type: 2,
                    Material: 2,
                    Statut: 20,
                    PU_HT: 280,
                    Qte: 1,
                    Remise: 0,
                    Commentaire: 'Dent 16',
                    Connectics: [],
                    Dents: [16]
                }
            ],
            Montant_HT: 280,
            Statut: 'active'
        }
    ];
}

// ===== QUESTIONS/EXERCICES =====

/**
 * EXERCICE 1 (15 points)
 * Fonction pour calculer le montant total HT d'une commande
 * Prend en compte : PU_HT * Qte - (PU_HT * Qte * Remise / 100)
 */
function calculerMontantCommande(commande) {
    // TODO: Complétez cette fonction

    // Vérifie que la commande est valide et contient bien des articles
    if (!commande ){
        console.log("... Commande Invalide ")
        return 0;
    } 

    const articlesCommande = commande.articles

    // Vérifie que la commande contient bien des articles
    if (!Array.isArray(articlesCommande)){
        console.log("... Commande sans articles ")
        return 0;
    } 

    // Parcourez tous les articles de la commande et Calculez le montant total
    const montantTotal = articlesCommande.reduce((total, article) => {
        const montantArticle = article.PU_HT * article.Qte;
        const remise = (montantArticle * article.Remise) / 100;
        return total + (montantArticle - remise);
    }, 0);

    return montantTotal
}

/**
 * EXERCICE 2 (20 points)
 * Fonction pour créer une nouvelle commande
 * Doit générer automatiquement :
 * - L'ID de commande (nextCommandeId++)
 * - La référence (format: SPW-{id})
 * - La date de livraison (7 jours ouvrables après la date de commande)
 * - La date d'expédition (1 jour ouvrable avant la livraison)
 */
function creerNouvelleCommande(clientId, refClient, commentaire, articlesData) {
    // TODO: Complétez cette fonction

    // 1. Vérifiez que le client existe
    const isClient = clients.find(client => client._id === clientId)
    if (!isClient) {
        console.log("... Client introuvable!");
        return null;
    }

    // 2. Créez une nouvelle instance de Commande
    const newCommande = new Commande();

    // 3. Remplissez les champs automatiquement
    nextCommandeId += 1
    newCommande._id = nextCommandeId ;
    newCommande.Reference = `SPW-${newCommande._id}`;
    newCommande.Date = new Date();
    newCommande.Date_livraison = ajouterJoursOuvrables(newCommande.Date, 7);
    newCommande.Date_expedition = ajouterJoursOuvrables(newCommande.Date, 6);
    newCommande.Ref_client = refClient;
    newCommande.CommentaireClient = commentaire;
    newCommande.client = isClient;

    // 4. Créez les articles à partir d'articlesData
     newCommande.articles = (articlesData || []).map(article => ({
        _id: article._id,
        Lot: `${article._id}_${newCommande._id}`,
        Libelle: article.libelle,
        Type: article.type,
        Material: article.material,
        Statut: 10,
        PU_HT: article.pu_ht,
        Qte: article.qte || 1,
        Remise: article.remise || 0,
        Commentaire: article.commentaire || '',
        Connectics: article.connectics || [],
        Dents: article.dents || []
    }));

    // 5. Calculez le montant total
    const montantTotal = calculerMontantCommande(newCommande)
    newCommande.Montant_HT = montantTotal

    // 6. Ajoutez la commande au tableau commandes
    commandes.push(newCommande)

    // 7. Retournez la commande créée ou null en cas d'erreur
    return newCommande
}

/**
 * EXERCICE 3 (15 points)
 * Fonction pour rechercher des commandes par critères
 * Critères possibles : clientId, statut, dateDebut, dateFin, montantMin, montantMax
 */
function rechercherCommandes(criteres) {
    // TODO: Complétez cette fonction
    // Filtrez le tableau commandes selon les critères fournis
    // Gérez les cas où certains critères sont undefined/null
    const commandesFiltred = commandes.filter(commande => {
       return ( 
        (!criteres.clientId || commande.client._id == criteres.clientId) && 
         (!criteres.statut || commande.Statut === criteres.statut) &&
            (!criteres.dateDebut || commande.Date >= criteres.dateDebut) &&
            (!criteres.dateFin || commande.Date <= criteres.dateFin) &&
            (!criteres.montantMin || commande.Montant_HT >= criteres.montantMin) &&
            (!criteres.montantMax || commande.Montant_HT <= criteres.montantMax)
       )
    })
    // Retournez un tableau des commandes correspondantes
    return commandesFiltred
}

/**
 * EXERCICE 4 (20 points)
 * Fonction pour mettre à jour le statut d'un article dans une commande
 * Statuts possibles : 10: Reception_cde, 20: Design, 30: Validation_design, 
 *                    40: Production, 50: Controle, 60: Expedie, 70: Livre, 500: Annule
 */
function mettreAJourStatutArticle(commandeId, lotArticle, nouveauStatut) {
    // TODO: Complétez cette fonction
    // 1. Trouvez la commande par son ID
    const commande = commandes.find(com => com._id === commandeId)
    if (!commande) {
        console.log("... commande introuvable!")
        return false
    }
    // 2. Trouvez l'article par son lot
    const articleIndex = commande.articles.findIndex(art => art.Lot === lotArticle);
    if (articleIndex === -1) {
        console.log("... article introuvable!")
        return false
    }
    // 3. Mettez à jour le statut
    commande.articles[articleIndex].Statut = nouveauStatut
    // 4. Vérifiez si tous les articles sont livrés pour marquer la commande comme livrée
    if (commande.articles.every(a => obtenirNomStatut(a.Statut) === 'Livre')) {
        commande.Statut = 'livre';
    }


    // 5. Retournez true si succès, false sinon
    return true
}

/**
 * EXERCICE 5 (15 points)
 * Fonction pour générer un rapport de commandes par type d'article
 * Doit retourner un objet avec le nombre de commandes par type
 */
function genererRapportParType() {
    // TODO: Complétez cette fonction

    const count = {
        "Amovible": 0,
        "Dento": 0,
        "Implanto": 0,
        "Autre": 0
    }
    // Parcourez toutes les commandes et leurs articles
    commandes.forEach(commande => {
        commande.articles.forEach(article => {
            // Comptez les articles par type (0: Amovible, 1: Dento, 2: Implanto, 3: Autre)
            const type = obtenirNomType(article.Type)
            count[type] ++;
        })
    })
    // Retournez un objet : { "Amovible": count, "Dento": count, "Implanto": count, "Autre": count }
    return count
}

/**
 * EXERCICE 6 (15 points)
 * Fonction pour valider les données d'un client
 * Doit vérifier : email valide, téléphone valide, adresse complète
 */
function validerDonneesClient(client) {
    // TODO: Complétez cette fonction
    const err = { valide: true, erreurs: [] }

    // vérifier si client est valide
    if (!client) {
        return { valide: false, erreurs: [...err.erreurs, "... Client invalide"] };
    }
    // Vérifiez que tous les champs obligatoires sont remplis
        if (!client.Nom || !client.Prenom || !client.Email || !client.Telephone) {
        err.valide = false
        err.erreurs.push("... Champs obligatoires manquants ( nom, prenom, email, telephone");
    }
    // Validez le format de l'email
    if (!client.Email.includes("@") || !client.Email.includes(".")) {
        err.valide = false
        err.erreurs.push("... Email invalide");
    }
    // Validez le format du téléphone français
    const telFormat = /^(?:\+33|0)[1-9]\d{8}$/;
    if (client.Telephone && !telFormat.test(client.Telephone)) {
        err.valide = false
        err.erreurs.push("... Telephone invalide (format attendu : 0X XX XX XX XX ou +33X XX XX XX XX)");
    }
    // Vérifiez que l'adresse est complète (Adr1, CP, Ville)
        if (!client.Adresse.Adr1 || !client.Adresse.CP || !client.Adresse.Ville) {
        erreurs.push("... Adresse incomplète");
    }
    // Retournez un objet : { valide: boolean, erreurs: string[] }
    return err
}

// ===== FONCTIONS UTILITAIRES (À NE PAS MODIFIER) =====

function ajouterJoursOuvrables(date, jours) {
    const result = new Date(date);
    let joursAjoutes = 0;
    
    while (joursAjoutes < jours) {
        result.setDate(result.getDate() + 1);
        // Exclure samedi (6) et dimanche (0)
        if (result.getDay() !== 0 && result.getDay() !== 6) {
            joursAjoutes++;
        }
    }
    
    return result;
}

function obtenirNomType(typeNumber) {
    const types = ['Amovible', 'Dento', 'Implanto', 'Autre'];
    return types[typeNumber] || 'Inconnu';
}

function obtenirNomStatut(statutNumber) {
    const statuts = {
        10: 'Reception_cde',
        20: 'Design',
        30: 'Validation_design',
        40: 'Production',
        50: 'Controle',
        60: 'Expedie',
        70: 'Livre',
        500: 'Annule'
    };
    return statuts[statutNumber] || 'Inconnu';
}

// ===== TESTS D'EXÉCUTION =====

function executerTests() {
    console.log('=== DÉBUT DES TESTS ===\n');
    
    initTestData();
    
    // Test Exercice 1
    console.log('Test Exercice 1 - Calcul montant commande:');
    const montant = calculerMontantCommande(commandes[0]);
    console.log(`Montant calculé: ${montant} €`);
    console.log('Résultat attendu: 280 €\n');
    
    // Test Exercice 2
    console.log('Test Exercice 2 - Création nouvelle commande:');
    const nouvelleCommande = creerNouvelleCommande('CLI002', 'PAT002', 'Test commande', [
        { _id: 'CIC2', libelle: 'Couronne Implanto Céramo', type: 2, material: 2, pu_ht: 320, dents: [26] }
    ]);
    console.log(`Commande créée: ${nouvelleCommande ? nouvelleCommande.Reference : 'ERREUR'}\n`);
    
    // Test Exercice 3
    console.log('Test Exercice 3 - Recherche commandes:');
    const resultats = rechercherCommandes({ clientId: 'CLI001', statut: 'active' });
    console.log(`Commandes trouvées: ${resultats.length}\n`);
    
    // Test Exercice 4
    console.log('Test Exercice 4 - Mise à jour statut article:');
    const successUpdate = mettreAJourStatutArticle(1001, 'CIC11001_1', 30);
    console.log(`Mise à jour réussie: ${successUpdate}\n`);
    
    // Test Exercice 5
    console.log('Test Exercice 5 - Rapport par type:');
    const rapport = genererRapportParType();
    console.log('Rapport généré:', rapport, '\n');
    
    // Test Exercice 6
    console.log('Test Exercice 6 - Validation client:');
    const validation = validerDonneesClient(clients[0]);
    console.log('Validation:', validation);
    
    console.log('\n=== FIN DES TESTS ===');
}

// Décommentez la ligne suivante pour exécuter les tests
executerTests();


module.exports = {
    calculerMontantCommande,
    creerNouvelleCommande,
    rechercherCommandes,
    mettreAJourStatutArticle,
    genererRapportParType,
    validerDonneesClient,
    executerTests,
    commandes,
    clients
};
