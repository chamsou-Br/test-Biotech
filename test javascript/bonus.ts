
/**
 * TO EXECUTE 
 * tsc bonus.ts --lib ES2015,DOM
 * node bonus.js
 */

/**
 * TEST D'EMBAUCHE COMPLÉTÉ
 * Candidat : Berkane chemseddine
 * Date : 31-08-2025
 * Temps passé : 2h
 */



enum ETypeArticle {
    Amovible = "Amovible",
    Dento = "Dento",
    Implanto = "Implanto",
    Autre = "Autre"
}

enum EStatusArticle {
    Reception_cde = "Reception_cde",
    Design = "Design",
    Validation_design = "Validation design",
    Production = "Production",
    Controle = "Controle",
    Expedie = "Expedie",
    Livre = "Livre",
    Annule = "Annule"
}

enum EMaterialArticle {
    Titane = "Titane", 
    ChromeCobalt = "Chrome cobalt", 
    Zircone = "Zircone", 
    Autre = "Zircone"
}

enum EStatusCommande {
    Active = 'active',
    Annule = 'annule',
    Livre = 'livre'
}

interface IAdresse {
  Adr1: string
  Adr2: string
  CP: string
  Ville: string
  Pays: string
}


interface IArticle {
  _id: string | null
  Lot: string
  Libelle: string
  Type: ETypeArticle
  Material: EMaterialArticle
  Statut: EStatusArticle
  PU_HT: number
  Qte: number
  Remise: number
  Commentaire: string
  Connectics: string[]
  Dents: number[]
}


interface IClient {
  _id: string
  Nom: string
  Prenom: string
  Societe: string
  Email: string
  Telephone: string
  Adresse: IAdresse
}

interface ICommande {
  _id: number
  Reference: string
  Date: Date
  Date_livraison: Date | null
  Date_expedition: Date | null
  Ref_client: string
  CommentaireClient: string
  client: IClient
  articles: IArticle[]
  Montant_HT: number
  Statut: EStatusCommande
}

let commandes: ICommande[] = []
let clients: IClient[] = []
let nextCommandeId = 1001

const initTestData = () => {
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
  ]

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
          Type: ETypeArticle.Implanto,
          Material: EMaterialArticle.Zircone,
          Statut: EStatusArticle.Design,
          PU_HT: 280,
          Qte: 1,
          Remise: 0,
          Commentaire: 'Dent 16',
          Connectics: [],
          Dents: [16]
        }
      ],
      Montant_HT: 280,
      Statut: EStatusCommande.Active
    }
  ]
}


const calculerMontantCommande =(commande: ICommande | null): number => {
    if (!commande) return 0;
    const articlesCommande = commande.articles;
    if (!Array.isArray(articlesCommande)) return 0;
    return articlesCommande.reduce((total, article) => {
        const montantArticle = article.PU_HT * article.Qte;
        const remise = (montantArticle * article.Remise) / 100;
        return total + (montantArticle - remise);
    }, 0);
}

const creerNouvelleCommande = (clientId: string, refClient: string, commentaire: string, articlesData: IArticle[]): ICommande | null => {
    const isClient = clients.find(client => client._id === clientId);
    if (!isClient) return null;

    const newCommande: ICommande = {
        _id: nextCommandeId + 1,
        Reference: '',
        Date: new Date(),
        Date_livraison: null,
        Date_expedition: null,
        Ref_client: refClient,
        CommentaireClient: commentaire,
        client: isClient,
        articles: [],
        Montant_HT: 0,
        Statut: EStatusCommande.Active
    };

    nextCommandeId += 1;
    newCommande.Reference = `SPW-${newCommande._id}`;
    newCommande.Date_livraison = ajouterJoursOuvrables(newCommande.Date, 7);
    newCommande.Date_expedition = ajouterJoursOuvrables(newCommande.Date, 6);

    newCommande.articles = (articlesData || []).map(article => ({
        _id: article._id || null,
        Lot: `${article._id}_${newCommande._id}`,
        Libelle: article.Libelle || '',
        Type: article.Type || ETypeArticle.Amovible,
        Material: article.Material || EMaterialArticle.Titane,
        Statut: EStatusArticle.Reception_cde,
        PU_HT: article.PU_HT || 0,
        Qte: article.Qte || 1,
        Remise: article.Remise || 0,
        Commentaire: article.Commentaire || '',
        Connectics: article.Connectics || [],
        Dents: article.Dents || []
    }));

    newCommande.Montant_HT = calculerMontantCommande(newCommande);

    commandes.push(newCommande)

    return newCommande;
}

const rechercherCommandes = (criteres: {
    clientId?: string,
    statut?: EStatusCommande,
    dateDebut?: Date,
    dateFin?: Date,
    montantMin?: number,
    montantMax?: number
}): ICommande[] => {
    return commandes.filter(commande => 
        (!criteres.clientId || commande.client._id === criteres.clientId) &&
        (!criteres.statut || commande.Statut === criteres.statut) &&
        (!criteres.dateDebut || commande.Date >= criteres.dateDebut) &&
        (!criteres.dateFin || commande.Date <= criteres.dateFin) &&
        (!criteres.montantMin || commande.Montant_HT >= criteres.montantMin) &&
        (!criteres.montantMax || commande.Montant_HT <= criteres.montantMax)
    );
}

const mettreAJourStatutArticle = (commandeId: number, lotArticle: string, nouveauStatut: EStatusArticle): boolean => {
    const commande = commandes.find(com => com._id === commandeId);
    if (!commande) return false;

    const articleIndex = commande.articles.findIndex(art => art.Lot === lotArticle);
    if (articleIndex === -1) return false;

    commande.articles[articleIndex].Statut = nouveauStatut;
    if (commande.articles.every(a => a.Statut === EStatusArticle.Livre)) {
        commande.Statut = EStatusCommande.Livre;
    }
    return true;
}

const genererRapportParType = (): Record<string, number> => {
    const count: Record<string, number> = { "Amovible": 0, "Dento": 0, "Implanto": 0, "Autre": 0 };
    commandes.forEach(commande => {
        commande.articles.forEach(article => {
            const type = article.Type.toString();
            count[type] = (count[type] || 0) + 1;
        });
    });
    return count;
}

const validerDonneesClient = (client: IClient | null) => {
    const err = { valide: true, erreurs: [] as string[] };
    if (!client) return { valide: false, erreurs: ["... Client invalide"] };

    if (!client.Nom || !client.Prenom || !client.Email || !client.Telephone) {
        err.valide = false;
        err.erreurs.push("... Champs obligatoires manquants (nom, prenom, email, telephone)");
    }

    if (!client.Email.includes("@") || !client.Email.includes(".")) {
        err.valide = false;
        err.erreurs.push("... Email invalide");
    }

    const telFormat = /^(?:\+33|0)[1-9]\d{8}$/;
    if (client.Telephone && !telFormat.test(client.Telephone)) {
        err.valide = false;
        err.erreurs.push("... Telephone invalide (format attendu : 0X XX XX XX XX ou +33X XX XX XX XX)");
    }

    if (!client.Adresse.Adr1 || !client.Adresse.CP || !client.Adresse.Ville) {
        err.valide = false;
        err.erreurs.push("... Adresse incomplète");
    }

    return err;
}



const ajouterJoursOuvrables = (date: Date, jours : number) =>{
    const result = new Date(date);
    let joursAjoutes = 0;
    
    while (joursAjoutes < jours) {
        result.setDate(result.getDate() + 1);
        if (result.getDay() !== 0 && result.getDay() !== 6) {
            joursAjoutes++;
        }
    }
    
    return result;
}


const executerTests = () => {
    console.log('=== DÉBUT DES TESTS ===\n');
    
    initTestData();
    
    // TEXO 01
    console.log('Test Exercice 1 - Calcul montant commande:');
    const montant = calculerMontantCommande(commandes[0]);
    console.log(`Montant calculé: ${montant} €`);
    console.log('Résultat attendu: 280 €\n');
    
    // TEXO 02
    console.log('Test Exercice 2 - Création nouvelle commande:');
    const nouvelleCommande = creerNouvelleCommande('CLI002', 'PAT002', 'Test commande', [
        {
            _id: 'CIC2',
            Lot: '',
            Libelle: 'Couronne Implanto Céramo',
            Type: ETypeArticle.Implanto,
            Material: EMaterialArticle.Zircone,
            Statut: EStatusArticle.Reception_cde,
            PU_HT: 320,
            Qte: 1,
            Remise: 0,
            Commentaire: '',
            Connectics: [],
            Dents: [26]
        }
    ]);
    console.log(`Commande créée: ${nouvelleCommande ? nouvelleCommande.Reference : 'ERREUR'}\n`);
    
    // TEXO 03
    console.log('Test Exercice 3 - Recherche commandes:');
    const resultats = rechercherCommandes({ clientId: 'CLI001', statut: EStatusCommande.Active });
    console.log(`Commandes trouvées: ${resultats.length}\n`);
    
    // TEXO 04
    console.log('Test Exercice 4 - Mise à jour statut article:');
    const successUpdate = mettreAJourStatutArticle(1001, 'CIC11001_1', EStatusArticle.Validation_design);
    console.log(`Mise à jour réussie: ${successUpdate}\n`);
    
    // TEXO 05
    console.log('Test Exercice 5 - Rapport par type:');
    const rapport = genererRapportParType();
    console.log('Rapport généré:', rapport, '\n');
    
    // TEXO 06
    console.log('Test Exercice 6 - Validation client:');
    const validation = validerDonneesClient(clients[0]);
    console.log('Validation:', validation);
    
    console.log('\n=== FIN DES TESTS ===');
}

executerTests()
