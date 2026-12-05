// ─────────────────────────────────────────────────────────────
//  MAISON ÉCLAT — fichier unique de personnalisation
//  Pour un client : modifier ce fichier + remplacer /public/images.
//  Site de démonstration — entreprise fictive. Aucun prix chiffré.
// ─────────────────────────────────────────────────────────────

const config = {
  marque: {
    nom: 'Maison Éclat',
    monogramme: 'MÉ',
    slogan: 'Salon de coiffure & beauté',
    ville: 'Cocody, Abidjan',
    // texte gravé sur l'enseigne de la façade dessinée du hero
    enseigne: 'MAISON ÉCLAT',
  },

  couleurs: {
    bordeaux: '#5b1424', // fond signature
    nuit: '#1c0d10', // presque noir, chaud
    or: '#cfa968', // accent unique, boutons, filets
    ivoire: '#f7f1e8', // sections claires
    beige: '#e9dccb', // sections secondaires
  },

  contact: {
    telephone: '07 00 00 00 00',
    whatsapp: '2250700000000', // format international sans +
    email: 'bonjour@maisoneclat.demo',
    adresse: 'Rue des Jardins, Riviera 2',
    repere: 'À deux minutes du carrefour de la Riviera 2',
    ville: 'Cocody, Abidjan',
    reseaux: '@maisoneclat.demo',
  },

  demo: 'Site de démonstration',

  bandeauHaut: 'Rendez-vous par WhatsApp · réponse en moins d’une heure',
  bandeauHautCourt: 'Rendez-vous par WhatsApp · réponse en 1 h',

  navigation: [
    { label: 'Prestations', ancre: '#prestations' },
    { label: 'La maison', ancre: '#maison' },
    { label: 'Réalisations', ancre: '#galerie' },
    { label: 'Avis', ancre: '#avis' },
    { label: 'Infos', ancre: '#infos' },
  ],

  hero: {
    surtitre: 'Cocody · Riviera 2 · depuis 2014',
    // chaque ligne du titre : italique = serif dorée
    titre: [
      { texte: 'L’art de', italique: false },
      { texte: 'sublimer', italique: false },
      { texte: 'vos cheveux.', italique: true },
    ],
    sousTitre:
      'Tresses, locks, soins des cheveux naturels, ongles et maquillage. Un salon pensé pour vous, où chaque détail compte.',
    ctaPrincipal: 'Prendre rendez-vous',
    ctaSecondaire: 'Voir les prestations',
    image: '/images/tresses-etoile.jpg',
    imageAlt: 'Nattes collées en étoile, vues de dessus',
    infos: ['Mar → Dim', 'Sans attente', '4,9/5 clientes'],
    messageWhatsApp: 'Bonjour Maison Éclat, je souhaite prendre rendez-vous.',
  },

  bandeau: [
    'Box braids',
    'Nattes collées',
    'Knotless',
    'Locks',
    'Tissage',
    'Perruques',
    'Soins au karité',
    'Onglerie',
    'Soin du visage',
    'Maquillage mariée',
  ],

  maison: {
    surtitre: 'La maison',
    titre: [
      { texte: 'Ici, vous êtes', italique: false },
      { texte: 'la priorité.', italique: true },
    ],
    texte: [
      'Maison Éclat est née d’une idée simple : offrir aux femmes d’Abidjan un salon où l’on prend le temps. Le temps d’écouter, de comprendre la texture de vos cheveux, de choisir la coiffure qui vous ressemble.',
      'Nos expertes travaillent les cheveux crépus, frisés et défrisés avec des produits doux, sans jamais tirer sur vos racines.',
    ],
    signature: 'Awa, fondatrice',
    imagePrincipale: '/images/salon-or.jpg',
    imagePrincipaleAlt: 'Le salon, ses fauteuils et ses lumières dorées',
    imageSecondaire: '/images/mains-tresse.jpg',
    imageSecondaireAlt: 'Mains d’une coiffeuse qui sépare une mèche avant de tresser',
    compteurs: [
      { valeur: 12, decimales: 0, suffixe: ' ans', label: 'au service de vos cheveux' },
      { valeur: 7, decimales: 0, suffixe: '', label: 'expertes passionnées' },
      { valeur: 4.9, decimales: 1, suffixe: '/5', label: 'note moyenne des clientes' },
      { valeur: 6, decimales: 0, suffixe: ' j/7', label: 'ouvert, dimanche compris' },
    ],
  },

  prestations: {
    surtitre: 'Prestations',
    titre: [
      { texte: 'Tout pour', italique: false },
      { texte: 'votre éclat.', italique: true },
    ],
    intro: 'Choisissez une prestation : elle s’ajoute directement à votre demande de rendez-vous.',
    mention: 'Tarifs sur demande',
    cta: 'Réserver',
    categories: [
      {
        id: 'tresses',
        label: 'Tresses & coiffure afro',
        court: 'Tresses',
        image: '/images/cauris.jpg',
        imageAlt: 'Nattes collées ornées de cauris, vues de dessus',
        accroche: 'Des tresses nettes, légères, qui tiennent des semaines.',
        liste: [
          { nom: 'Box braids', detail: 'Fines, moyennes ou XXL, longueur au choix.', duree: '4 h à 6 h' },
          { nom: 'Nattes collées', detail: 'Motifs géométriques, cauris ou perles en option.', duree: '2 h à 3 h' },
          { nom: 'Tresses knotless', detail: 'Sans nœud à la racine, plus douces pour le cuir chevelu.', duree: '5 h à 7 h' },
          { nom: 'Tissage & closure', detail: 'Pose cousue ou closure, mèches fournies ou apportées.', duree: '3 h' },
          { nom: 'Perruque sur mesure', detail: 'Confection, personnalisation et pose de votre perruque.', duree: 'Sur rendez-vous' },
        ],
      },
      {
        id: 'soins',
        label: 'Soins & cheveux naturels',
        court: 'Soins',
        image: '/images/locks-dos.jpg',
        imageAlt: 'Longues locks couleur miel, vues de dos',
        accroche: 'Des cheveux naturels forts, hydratés et en bonne santé.',
        liste: [
          { nom: 'Diagnostic capillaire', detail: 'Texture, porosité et cuir chevelu analysés avec vous.', duree: '30 min' },
          { nom: 'Soin profond au karité', detail: 'Bain d’huile, vapeur et masque nourrissant.', duree: '1 h 30' },
          { nom: 'Départ & entretien de locks', detail: 'Création, resserrage et soin des racines.', duree: '2 h à 4 h' },
          { nom: 'Coupe & brushing', detail: 'Sur cheveux naturels ou défrisés, mise en forme comprise.', duree: '1 h' },
        ],
      },
      {
        id: 'ongles',
        label: 'Ongles',
        court: 'Ongles',
        image: '/images/ongles-bijoux.jpg',
        imageAlt: 'Mains aux ongles longs décorés et bagues dorées',
        accroche: 'Des mains soignées jusqu’au bout des ongles.',
        liste: [
          { nom: 'Manucure & semi-permanent', detail: 'Soin des cuticules, couleur qui tient trois semaines.', duree: '1 h' },
          { nom: 'Gel & capsules', detail: 'Extension en forme amande, carrée ou stiletto.', duree: '1 h 30' },
          { nom: 'Nail art', detail: 'Dorure, strass et motifs peints à la main.', duree: 'Selon le motif' },
          { nom: 'Beauté des pieds', detail: 'Bain, gommage, soin des talons et vernis.', duree: '1 h' },
        ],
      },
      {
        id: 'visage',
        label: 'Visage & maquillage',
        court: 'Visage',
        image: '/images/pinceaux.jpg',
        imageAlt: 'Pinceaux de maquillage dorés dans une lumière chaude',
        accroche: 'Un teint lumineux, pour tous les jours comme pour le grand jour.',
        liste: [
          { nom: 'Soin éclat du visage', detail: 'Nettoyage, gommage, masque et massage relaxant.', duree: '1 h' },
          { nom: 'Maquillage événement', detail: 'Soirée, baptême, anniversaire : teint et regard sur mesure.', duree: '1 h' },
          { nom: 'Forfait mariée', detail: 'Essai, maquillage et coiffure le jour J, à domicile possible.', duree: 'Sur rendez-vous' },
          { nom: 'Sourcils & cils', detail: 'Restructuration des sourcils, rehaussement ou pose de cils.', duree: '45 min' },
        ],
      },
    ],
  },

  rituel: {
    surtitre: 'Le rituel',
    titre: [
      { texte: 'Quatre temps,', italique: false },
      { texte: 'un seul résultat.', italique: true },
    ],
    etapes: [
      { titre: 'Accueil & diagnostic', texte: 'Un thé, un échange, et l’analyse de vos cheveux ou de votre peau.', icone: 'loupe' },
      { titre: 'Soin sur mesure', texte: 'Lavage doux, huiles et masques choisis pour vous.', icone: 'goutte' },
      { titre: 'Création', texte: 'Tresses, coupe, ongles ou maquillage, réalisés sans vous presser.', icone: 'ciseaux' },
      { titre: 'Finition & conseils', texte: 'Les bons gestes et les bons produits pour garder l’éclat chez vous.', icone: 'etoile' },
    ],
  },

  galerie: {
    surtitre: 'Réalisations',
    titre: [
      { texte: 'Le travail', italique: false },
      { texte: 'de nos mains.', italique: true },
    ],
    images: [
      { src: '/images/cauris.jpg', alt: 'Nattes collées ornées de cauris', legende: 'Nattes & cauris', forme: 'arche' },
      { src: '/images/ongles-nude.jpg', alt: 'Ongles nude en amande', legende: 'Manucure nude', forme: 'rect' },
      { src: '/images/tresses-violettes.jpg', alt: 'Tresses violettes relevées, vues de dos', legende: 'Tresses couleur', forme: 'rect' },
      { src: '/images/soin-fleurs.jpg', alt: 'Soin du visage, rondelle de concombre et fleurs', legende: 'Soin éclat', forme: 'arche' },
      { src: '/images/locks-dos.jpg', alt: 'Locks couleur miel vues de dos', legende: 'Locks miel', forme: 'rect' },
      { src: '/images/maquillage-palette.jpg', alt: 'Pinceaux, rouge à lèvres et poudre sur fond beige', legende: 'Maquillage', forme: 'rect' },
      { src: '/images/tresses-nuit.jpg', alt: 'Nattes collées dans la pénombre', legende: 'Nattes collées', forme: 'rect' },
      { src: '/images/ongles-doux.jpg', alt: 'Mains aux ongles rose poudré', legende: 'Semi-permanent', forme: 'arche' },
      { src: '/images/salon-cabine.jpg', alt: 'Cabine privée avec fauteuil et miroir rond', legende: 'Cabine privée', forme: 'rect' },
    ],
  },

  avis: {
    surtitre: 'Avis clientes',
    note: '4,9/5 · plus de 200 avis',
    liste: [
      {
        texte: 'Mes nattes collées ont tenu un mois entier, sans tirer. On sent que l’équipe connaît vraiment nos cheveux.',
        nom: 'Aminata K.',
        prestation: 'Nattes collées',
      },
      {
        texte: 'J’ai écrit sur WhatsApp le matin, j’étais installée l’après-midi. Accueil impeccable, salon magnifique.',
        nom: 'Grâce D.',
        prestation: 'Box braids',
      },
      {
        texte: 'Le forfait mariée était parfait : essai, maquillage, coiffure. Mes photos sont sublimes.',
        nom: 'Prisca A.',
        prestation: 'Forfait mariée',
      },
      {
        texte: 'Enfin un salon qui prend soin de mes locks au lieu de les abîmer. Je ne vais plus ailleurs.',
        nom: 'Mariam T.',
        prestation: 'Entretien de locks',
      },
      {
        texte: 'Nail art doré pour les fêtes : tout le monde m’a demandé l’adresse du salon.',
        nom: 'Estelle B.',
        prestation: 'Nail art',
      },
    ],
  },

  rendezVous: {
    surtitre: 'Rendez-vous',
    titre: [
      { texte: 'Votre moment,', italique: false },
      { texte: 'en trois touches.', italique: true },
    ],
    intro: 'Choisissez la prestation, le jour et l’heure. Votre demande part sur WhatsApp, nous confirmons en moins d’une heure.',
    creneaux: ['08:30', '10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'],
    bouton: 'Envoyer sur WhatsApp',
    apercu: 'Aperçu du message',
    // message composé en direct à partir du formulaire
    gabarit: ({ prestation, jour, heure, nom, note }) =>
      [
        'Bonjour Maison Éclat,',
        `je souhaite un rendez-vous pour : ${prestation}.`,
        `${jour ? `Le ${jour}` : 'Jour à convenir'}${heure ? `, vers ${heure}` : ''}.`,
        note ? `Précision : ${note}` : null,
        nom ? `Merci, ${nom}` : 'Merci !',
      ]
        .filter(Boolean)
        .join('\n'),
  },

  infos: {
    surtitre: 'Infos pratiques',
    titre: [
      { texte: 'Nous trouver,', italique: false },
      { texte: 'facilement.', italique: true },
    ],
    acces: ['Parking devant le salon', 'Climatisé', 'Wi-Fi & thé offerts'],
  },

  // index 0 = dimanche (comme Date.getDay())
  horaires: {
    jours: [
      { nom: 'Dimanche', ouverture: '10:00', fermeture: '17:00' },
      { nom: 'Lundi', ferme: true },
      { nom: 'Mardi', ouverture: '08:30', fermeture: '20:00' },
      { nom: 'Mercredi', ouverture: '08:30', fermeture: '20:00' },
      { nom: 'Jeudi', ouverture: '08:30', fermeture: '20:00' },
      { nom: 'Vendredi', ouverture: '08:30', fermeture: '20:00' },
      { nom: 'Samedi', ouverture: '08:00', fermeture: '21:00' },
    ],
  },

  footer: {
    phrase: 'Coiffure, ongles & beauté à Cocody.',
    mentions: 'Entreprise fictive · Site de démonstration',
  },
}

export default config

export const lienWhatsApp = (message = '') =>
  `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(message)}`
