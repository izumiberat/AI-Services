// What the demo assistant is allowed to know. It answers ONLY from these sections.
// Keep this in step with index.html, atelier-claude.html and reunions.html: when the site changes, update the matching section here.
// Each section is cited by its id, and the visitor sees its title with a link.

const SITE = "https://izutech.fr/";
const BOOKING = "https://calendar.app.google/Y9YtHrf6hDHfdrVC7";

export const SECTIONS = [
  {
    id: "k1",
    title: "IzuTech en bref",
    url: SITE,
    text: `IzuTech, c'est Izumi Bérat, ingénieur basé à Pau. Automatisation, IA et outils sur mesure pour les PME. Deux façons d'aider. 1) Automatiser une tâche précise qui revient chaque semaine (documents à ressaisir, informations à chercher, réponses à préparer), avec les outils que l'entreprise a déjà : à partir de 900 €, prototype en 1 à 2 semaines. 2) Construire un outil sur mesure quand un outil central devient fragile ou qu'aucun logiciel du marché ne correspond au métier : à partir de 4 000 €. On peut commencer petit : automatiser une tâche, voir ce que ça change, puis décider s'il faut un outil plus complet. L'IA sert seulement là où elle fait vraiment gagner du temps. Moins de tâches répétitives, plus de temps pour ce qui compte : ce temps appartient à l'entreprise et à ses équipes, pour leur métier, leurs proches, ou simplement pour souffler. Le prix est annoncé avant de commencer. Et si ça n'en vaut pas la peine pour l'entreprise, il le dit. Pas de grand plan de « transformation » : on part d'une tâche précise qui coûte du temps chaque semaine.`
  },
  {
    id: "k2",
    title: "Exemples par secteur",
    url: SITE + "#secteurs",
    text: `Cabinets comptables : le logiciel comptable lit déjà les factures ; IzuTech s'occupe des pièces manquantes : les relances sont préparées, le cabinet valide l'envoi, et la liste par client est à jour avant la clôture.
Artisans et BTP : demandes de devis reçues par mail ou en photo, bons d'intervention, PV de chantier : les informations sont lues et rangées au bon endroit, à côté du logiciel de devis et de facturation.
Courtiers en assurance : un assistant retrouve la bonne clause dans les contrats et conditions générales, avec la référence du document.
Logistique et transport : les bons de livraison sont lus et rapprochés des commandes, sans ressaisie ; les écarts sont signalés.
Éditeurs de logiciels : chaque ticket de support arrive avec un brouillon de réponse dans le ton de l'entreprise ; l'équipe relit et envoie.
Administratif santé : les courriers et demandes entrants sont triés et résumés avant d'arriver sur le bon bureau.`
  },
  {
    id: "k3",
    title: "Offre : traitement automatique de données (à partir de 900 €)",
    url: SITE + "#services",
    text: `Les bons de livraison, bons de commande, bons d'intervention ou formulaires arrivent par email ou en PDF. L'outil lit les informations, les range dans le logiciel ou le tableur de l'entreprise, et signale ce qui mérite une vérification. L'entreprise garde la validation finale. Exemple : les bons de livraison rapprochés des commandes, les écarts signalés. Pour les factures, le logiciel comptable le fait déjà : Izumi aide à bien le régler. Prix : à partir de 900 €.`
  },
  {
    id: "k4",
    title: "Offre : assistant interne sur vos documents (à partir de 1 200 €)",
    url: SITE + "#services",
    text: `Les procédures, contrats et notes sont éparpillés. L'assistant répond aux questions de l'équipe à partir des documents de l'entreprise, et indique d'où vient chaque réponse. Exemple : un nouvel arrivant trouve seul comment traiter un dossier, sans interrompre ses collègues. Prix : à partir de 1 200 €. L'assistant de cette page de démonstration est une version miniature de cette offre, branchée sur le contenu du site izutech.fr.`
  },
  {
    id: "k5",
    title: "Offre : copilote pour le support client (à partir de 1 800 €)",
    url: SITE + "#services",
    text: `L'outil prépare un brouillon de réponse dans l'outil de support de l'entreprise (Zendesk, Intercom, Freshdesk…), dans le ton de la marque. L'équipe relit, corrige si besoin, et envoie. Exemple : les questions fréquentes sur la facturation ont une réponse prête à relire. Prix : à partir de 1 800 €.`
  },
  {
    id: "k6",
    title: "Prix, devis et ce qui est inclus",
    url: SITE + "#faq",
    text: `Chaque offre part d'une tâche précise. Le prix affiché est un prix de départ pour un périmètre défini ; il dépend ensuite du volume et des outils à relier. Outil sur mesure : à partir de 4 000 €. L'audit est gratuit et dure environ une heure pour automatiser une tâche. Pour un outil sur mesure, l'audit est payant : son prix est annoncé avant, et déduit du projet si l'entreprise continue ; le site ne donne pas ce prix, il faut en parler lors de l'appel. Après l'audit, l'entreprise reçoit un devis fixe, qui ne change pas en cours de route sans son accord. Inclus dans chaque offre : prototype sur les vraies données de l'entreprise, documentation, formation de l'équipe et 30 jours de suivi. Un abonnement à un outil d'IA est souvent nécessaire en plus ; il est chiffré dans le devis pour que le coût total soit connu avant de décider. Les prix sont nets : IzuTech est en franchise de TVA (TVA non applicable, art. 293 B du CGI).`
  },
  {
    id: "k15",
    title: "Logiciels sur mesure (à partir de 4 000 €)",
    url: SITE + "#sur-mesure",
    text: `Quand aucun outil du marché ne correspond au métier de l'entreprise, Izumi construit le logiciel adapté, en partant de sa façon de travailler. Exemples : remplacer une base Access ou un classeur Excel devenu fragile par une application web sur le réseau de l'entreprise, avec ses données et des écrans que l'équipe reconnaît ; suivi d'atelier et planning (arrêts machine saisis sur tablette, points ouverts envoyés à la bonne équipe, planning du lendemain calculé à partir des ordres de fabrication), démonstration possible sur demande ; outils métier (devis, chantiers, stocks, commandes) reliés à l'ERP ou au logiciel comptable existant au lieu de les remplacer. Prix : à partir de 4 000 €, selon ce qu'il faut reprendre et relier. On commence par un audit payant des outils actuels, dont le prix est annoncé avant et déduit du projet si l'entreprise continue. Interfaces possibles en français, anglais et japonais.`
  },
  {
    id: "k16",
    title: "Moins de réunions, plus de temps pour avancer",
    url: SITE + "reunions.html",
    text: `Accompagnement pour remplacer, pas à pas, les réunions de suivi et d'information par l'écrit, jusqu'à presque plus de réunions : points quotidiens écrits (réunion de production comprise), une page écrite par sujet à décider avec un responsable qui tranche, journal des décisions et annonces ; si une réunion reste, ordre du jour écrit à l'avance et compte rendu écrit. On garde et on encourage : entretiens individuels, travail côte à côte, ateliers de résolution de problèmes, groupes transverses entre services, QRQC courts sur le terrain si utiles. La méthode s'inspire de ce que font Toyota (problèmes et décisions sur une feuille A3 écrite), Fujitsu (temps de réunion mesuré par service, plus de 300 000 heures de réunion en moins sur l'exercice 2025), Panasonic (réunions raccourcies, positions écrites avant la réunion, 25 % de temps de réunion en moins), Alan (sans réunions depuis 2018), GitLab (l'écrit d'abord) ou Shopify. Les outils déjà présents dans l'entreprise suffisent souvent. Enjeu : une seule réunion quotidienne d'une heure à 6 personnes, c'est plus de 1 300 heures de travail par an ; le diagnostic calcule ce chiffre avec les réunions et les coûts réels de l'entreprise. Trois étapes : 1) diagnostic, 2 jours, 1 000 € (réunions récurrentes et heures par rôle, court questionnaire anonyme, choix des premières réunions à supprimer, raccourcir ou remplacer par de l'écrit) ; 2) pilote avec une équipe, 5 jours sur 6 à 8 semaines, 2 500 € (formats écrits, accompagnement court, mesure des heures de réunion avant et après) ; 3) extension aux autres équipes selon les résultats, 500 € par jour. Izumi l'a déjà fait comme directeur des projets web à Columbia University : les réunions d'une heure ont disparu par étapes ; sont restés les entretiens individuels, le travail côte à côte, les ateliers et les groupes transverses.`
  },
  {
    id: "k7",
    title: "Atelier : construire votre propre agent avec Claude (à partir de 450 €)",
    url: SITE + "atelier-claude.html",
    text: `Pour ceux qui préfèrent apprendre à le faire eux-mêmes. En une demi-journée, on construit ensemble un agent qui fait une vraie tâche du quotidien : trier des emails, préparer un compte rendu, tenir un tableau de suivi à jour. On repart avec un agent qui fonctionne et une méthode simple pour en créer d'autres. Aucune connaissance technique n'est nécessaire. Durée : une demi-journée, plus 1 h de suivi deux semaines après. Pour qui : dirigeants et équipes, jusqu'à 6 personnes. Où : dans l'entreprise à Pau, ou en visio. Prix : à partir de 450 €.`
  },
  {
    id: "k8",
    title: "Comment on travaille",
    url: SITE + "#process",
    text: `1. Un appel de 30 minutes, gratuit : on raconte ce qui prend du temps, Izumi dit honnêtement si l'IA peut aider.
2. L'audit : on regarde ensemble une tâche précise (combien de temps elle prend, ce qui peut être automatisé, ce qui doit rester humain). Devis fixe à la clé. Pour automatiser une tâche : gratuit, environ une heure. Pour un outil sur mesure : payant, prix annoncé avant, déduit du projet si l'entreprise continue.
3. Le prototype, en 1 à 2 semaines : il tourne sur les vraies données ; on l'essaie et on décide de continuer ou non.
4. La mise en place, en 4 à 8 semaines, une fois le prototype validé par le client : branchement aux outils, documentation et formation de l'équipe.
5. 30 jours de suivi : ajustements. Ensuite, une maintenance est possible si l'entreprise le souhaite.`
  },
  {
    id: "k9",
    title: "Les doutes fréquents",
    url: SITE + "#questions-doutes",
    text: `« On a essayé ChatGPT, c'est resté un gadget. » C'est normal sans accès aux documents et aux outils de l'entreprise. IzuTech branche l'IA sur le travail réel, pour une tâche précise.
« Je ne suis pas technique. » Pas besoin. Le client connaît son métier ; Izumi s'occupe de la technique et explique tout en mots simples.
« Nos données sont sensibles. » On choisit ensemble où elles sont traitées. Le RGPD est pris en compte dès le départ, et le client sait toujours où vont ses données.
« Et si l'IA se trompe ? » Ça arrive. C'est pour ça qu'une personne valide toujours avant que quelque chose parte chez un client ou dans la comptabilité.`
  },
  {
    id: "k10",
    title: "Outils, suivi et zone d'intervention",
    url: SITE + "#faq",
    text: `Outils : IzuTech travaille avec ceux que l'entreprise a déjà : logiciel comptable, CRM, Google Workspace ou Microsoft 365, outil de support. Si un outil se connecte mal, Izumi le dit dès l'audit. Logiciel comptable déjà en place : ça ne fait pas doublon. Les logiciels comptables lisent déjà très bien les factures et font le rapprochement bancaire, IzuTech ne refait pas ce travail. Izumi peut aider à bien choisir et paramétrer le logiciel, y compris pour la facture électronique, puis automatiser ce qu'il ne couvre pas : documents hors comptabilité, relances, liens entre les outils. Le site ne liste pas de logiciel comptable ou de CRM précis : pour un outil donné, il faut en parler lors de l'appel.
Après la livraison : 30 jours de suivi inclus, documentation, équipe formée ; ensuite une maintenance est possible.
Si le prototype ne convainc pas : pour automatiser une tâche, le client ne paie rien (l'acompte n'est demandé qu'une fois le prototype validé) ; pour un outil sur mesure, il paie seulement l'audit et les étapes déjà livrées. C'est écrit dans le devis.
Propriété : l'outil appartient au client une fois payé ; Izumi remet le code, les accès et une documentation claire, pour qu'un autre développeur puisse prendre la suite.
Temps à prévoir côté client : 30 minutes pour l'appel, environ une heure d'audit pour automatiser une tâche, puis le temps d'essayer le prototype et de former l'équipe ; Izumi dit dès l'audit ce dont il a besoin.
Remplacer des gens ? Ce n'est pas le but : l'outil prend en charge la ressaisie et les recherches, une personne garde la validation.
Zone : basé à Pau, déplacements volontiers en Nouvelle-Aquitaine ; pour le reste de la France, travail à distance.`
  },
  {
    id: "k11",
    title: "Qui est derrière IzuTech",
    url: SITE + "#apropos",
    text: `Izumi Bérat, ingénieur de formation. Il a commencé à l'Agence spatiale européenne, sur la mission BepiColombo vers Mercure, avec des équipes européennes et japonaises. Puis plusieurs années à New York dans l'informatique et le produit : migration d'infrastructures bancaires, puis directeur des projets web à l'Université Columbia, où il a piloté le passage d'une plateforme de collecte de fonds vers AWS et Salesforce. Plus récemment, il a dirigé une petite équipe de support technique pour des clients en Europe, aux États-Unis et au Japon. Il a aussi pris plusieurs années pour voyager en famille en Asie et en Europe. Il vit à Pau avec sa femme et leurs trois garçons, et travaille en français, en anglais et en japonais. En 2024, après trop d'heures devant l'écran, il a commencé chaque jour le yoga, la méditation et la course à pied ; depuis, il voit la technologie comme un moyen de se concentrer sur l'essentiel. Ce qui le motive : confier à la machine les tâches répétitives, pour que chacun retrouve du temps pour ce qu'il aime faire, pour ses proches et pour prendre soin de lui.`
  },
  {
    id: "k12",
    title: "Prendre contact",
    url: SITE + "#contact",
    text: `Appel de 30 minutes gratuit et sans engagement, en visio ou à Pau, à réserver ici : ${BOOKING}
Email : contact@izutech.fr
Formulaire sur le site : on décrit en quelques lignes la tâche qui fait perdre des heures, et Izumi répond par écrit sous deux jours ouvrés avec une piste concrète, ou dit que ça n'en vaut pas la peine. Gratuit et sans engagement.`
  },
  {
    id: "k13",
    title: "À propos de cette démonstration",
    url: SITE + "demo.html",
    text: `Cet assistant est une IA, pas une personne. C'est une démonstration de l'offre « assistant interne sur vos documents » : il répond uniquement à partir du contenu du site izutech.fr et indique ses sources. Chez un client, il serait branché sur les documents de l'entreprise. Il fonctionne avec un modèle de Mistral AI, entreprise française. IzuTech n'enregistre pas les conversations. Mistral AI peut conserver les échanges jusqu'à 30 jours pour lutter contre les abus. Il peut se tromper : pour un vrai projet, le mieux est d'en parler lors d'un appel. La page propose aussi une démonstration de lecture de document (facture, bon de livraison, devis) et un calcul du temps gagné. Une maquette de suivi d'atelier et de planning peut être montrée sur demande ; un outil sur mesure démarre à 4 000 €, et le devis fixe suit l'audit.`
  },
  {
    id: "k14",
    title: "Les autres activités d'IzuTech",
    url: SITE,
    text: `IzuTech propose aussi : une aide numérique à domicile pour les seniors à Pau (https://seniors.izutech.fr/), de l'interprétariat japonais – français – anglais pour les entreprises (https://interpretation.izutech.fr/), et Play Now, un site gratuit d'idées de jeux sans écran pour les enfants de 0 à 12 ans (https://play.izutech.fr/). Izumi peut aussi aider ponctuellement pour un site web ou un tableau de bord d'événement, mais son activité principale reste l'IA et les outils sur mesure.`
  }
];

export const SECTION_BY_ID = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));
export const BOOKING_URL = BOOKING;
