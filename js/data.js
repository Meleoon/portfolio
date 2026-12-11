/* =========================================================
   TOUT LE CONTENU DU SITE EST ICI.
   Tu modifies ce fichier → le site se met à jour.
   Les liens YouTube peuvent être collés en entier
   (https://youtu.be/..., https://www.youtube.com/watch?v=..., https://www.youtube.com/shorts/...).
   ========================================================= */

const SITE = {
  pseudo: "Meleon",
  metier: "Monteur vidéo",
  niveau: "07",                       // affiché dans la barre du haut : "XP: MONTAGE LVL 07"
  avatar: "assets/avatar.webp",       // ta photo de profil
  derniereMaj: "11 déc 2026",

  // Bio : à réécrire (garde des phrases courtes, style "fiche joueur")
  bio: {
    hello: "Salut !! Moi c'est Meleon, je monte des vidéos !",
    role: "Montage, motion design, sound design",
    mission: "Donner du rythme à tes vidéos et garder les gens jusqu'à la fin.",
    statut: "Dispo pour de nouveaux projets.",
  },

  // Logiciels affichés dans la fenêtre "Armes"
  // style : "rose", "gris" ou "verrouille" (affiché comme pas encore débloqué). Sans style = noir/vert.
  logiciels: [
    { nom: "Premiere Pro", style: "rose" },
    { nom: "DaVinci", style: "gris" },
    { nom: "CapCut", style: "verrouille" },
  ],

  // Compétences (0 à 100) affichées en barres d'XP
  stats: [
    { nom: "Rythme / cuts", valeur: 95 },
    { nom: "Motion design", valeur: 75 },
    { nom: "Sound design", valeur: 75 },
    { nom: "Étalonnage", valeur: 45 },
  ],

  contacts: {
    youtube: "https://www.youtube.com/@MeLeoon",
    discordPseudo: "meleoon",                   // copié au clic
    discordServeur: "",                         // lien d'invitation (optionnel) : https://discord.gg/...
    email: "",                                  // optionnel
  },

  // Tes montages : colle les liens YouTube.
  // format : "long" (vidéo classique, en haut) ou "short" (vertical, dans la grille des shorts)
  // chaine (optionnel) : la chaîne pour qui tu as monté la vidéo
  // vues / likes (optionnel) : chiffres affichés sur la carte — relevés sur YouTube le 11 déc 2026, à mettre à jour à la main
  // Créateurs affichés en premier dans « Ils m'ont fait confiance » (les autres suivent, du plus vu au moins vu)
  createursEnPremier: ["Azurhys"],
  montages: [
    { format: "long",  lien: "https://www.youtube.com/watch?v=eFQUxnCRSOY", chaine: "Azurhys", titre: "Comment construire un bon RANDOMIZER ?", desc: "Vidéo longue montée pour Azurhys.", tags: ["Vidéo longue"] },

    { format: "short", lien: "https://www.youtube.com/shorts/dcV1B0Rk53A", chaine: "Kapy", vues: 755006, likes: 22466, titre: "Tu savais que tu pouvais faire ça dans Minecraft ??", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/NvWDev52SGs", chaine: "JOSEPH", vues: 559270, likes: 9223, titre: "Le cercle impossible de Mario", desc: "Short pour JOSEPH.", tags: ["Mario"] },
    { format: "short", lien: "https://www.youtube.com/shorts/dOJ0rMGVsGo", chaine: "JOSEPH", vues: 495147, likes: 12825, titre: "Le Koopa qui tue", desc: "Short pour JOSEPH.", tags: ["Mario"] },
    { format: "short", lien: "https://www.youtube.com/shorts/ix84ni1XxVo", chaine: "Kapy", vues: 344915, likes: 6189, titre: "Cette orbe d'XP est GIGANTESQUE !!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/V1ksCjZy4Bc", chaine: "cl3o", vues: 289943, likes: 9550, titre: "Qui marie les femmes de Rudeus dans la timeline sans Rudeus ?", desc: "Short pour cl3o.", tags: ["Anime"] },
    { format: "short", lien: "https://www.youtube.com/shorts/6mLLCHNnQ4I", chaine: "cl3o", vues: 266429, likes: 13047, titre: "Pourquoi Spider-Man est le seul à souffrir lors du snap ?", desc: "Short pour cl3o.", tags: ["Ciné"] },
    { format: "short", lien: "https://www.youtube.com/shorts/jUuSU0N0RFo", chaine: "Kapy", vues: 260844, likes: 7403, titre: "Le secret pour trouver du diamant facilement", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/pCHstNApcyk", chaine: "cl3o", vues: 252835, likes: 9001, titre: "Ars le fils de Rudeus a inventé un nouveau style de combat dans Mushoku Tensei !", desc: "Short pour cl3o.", tags: ["Anime"] },
    { format: "short", lien: "https://www.youtube.com/shorts/2OZVVHKWic4", chaine: "cl3o", vues: 237802, likes: 8810, titre: "Qui sont les personnages les plus forts de Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/yuVUkFuuWw8", chaine: "cl3o", vues: 230219, likes: 9883, titre: "Avec qui Norn et Aisha se sont marié dans Mushoku Tensei ?", desc: "Short pour cl3o.", tags: ["Anime"] },
    { format: "short", lien: "https://www.youtube.com/shorts/YB-ljdtEUFI", chaine: "Kapy", vues: 225881, likes: 5904, titre: "Tu peux dépasser la limite de MINECRAFT ?!!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/tSuc46ygVVU", chaine: "Kapy", vues: 139456, likes: 4071, titre: "Les Mobs Se Vengent Sur Moi ?!!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/aD3CpFggjoo", chaine: "cl3o", vues: 136928, likes: 4769, titre: "Quel personnage a réussi à créer du fluide à portail dans Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/6OCWDgqE7zU", chaine: "cl3o", vues: 134540, likes: 4843, titre: "Quel est l'être le plus puissant de Rick et Morty ?!", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/RYpoc2Z5D04", chaine: "Kapy", vues: 132904, likes: 4259, titre: "Minecraft mais tout est TRIANGLE !?", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/rqRuu-PkcCk", chaine: "cl3o", vues: 131937, likes: 4712, titre: "Ces 3 filles sont mariées à leur famille dans Mushoku Tensei ?", desc: "Short pour cl3o.", tags: ["Anime"] },
    { format: "short", lien: "https://www.youtube.com/shorts/ojMYSMy7lCI", chaine: "Kapy", vues: 124182, likes: 1416, titre: "Le piège Minecraft que personne ne voit venir (si si je vous jure)", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/rh_fcOqTgJE", chaine: "cl3o", vues: 118519, likes: 5470, titre: "Linia épouse Rudeus dans Mushoku Tensei ??!", desc: "Short pour cl3o.", tags: ["Anime"] },
    { format: "short", lien: "https://www.youtube.com/shorts/Ihe5v8o72Pw", chaine: "cl3o", vues: 113291, likes: 5102, titre: "Pourquoi Rick ne voyage jamais dans le temps dans Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/XahqxCDZiHk", chaine: "Kapy", vues: 111366, likes: 2679, titre: "C’était juste un cauchemar…", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/75HPL-Dz1yA", chaine: "cl3o", vues: 107743, likes: 4911, titre: "Tout les yeux démoniaque expliqué dans Mushoku Tensei !", desc: "Short pour cl3o.", tags: ["Anime"] },
    { format: "short", lien: "https://www.youtube.com/shorts/xs2La7OxCfg", chaine: "cl3o", vues: 102023, likes: 3848, titre: "Pourquoi Evil Morty utilise un portail JAUNE dans Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/nvaMMpmTbLQ", chaine: "Kapy", vues: 99814, likes: 3201, titre: "Cette technique peut te tuer même avec un totem ??!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/qpVfwXcOVG0", chaine: "Kapy", vues: 90950, likes: 2857, titre: "Ces craft sont INUTILES mais ils sont là…", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/aMl4Koqltxw", chaine: "cl3o", vues: 81615, likes: 3628, titre: "Comment Rick connait l'existence de Froopyland dans Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/oVe1feUCbYA", chaine: "JOSEPH", vues: 80515, likes: 2372, titre: "Tu préfères ?", desc: "Short pour JOSEPH.", tags: ["Mario"] },
    { format: "short", lien: "https://www.youtube.com/shorts/sLo2vfABuMA", chaine: "cl3o", vues: 76385, likes: 2739, titre: "Laquelle des deux Beth est le vrai clone dans Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/na3L3UY5eLE", chaine: "Kapy", vues: 65192, likes: 1847, titre: "Le craft le plus HONTEUX du Jeu ?!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/UqNKhdI-8E8", chaine: "Kapy", vues: 61400, likes: 1286, titre: "Tu plantes MAL ta canne à sucre !", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/_7UbUYz8vpI", chaine: "JOSEPH", vues: 51660, likes: 2326, titre: "Le raccourci hacké", desc: "Short pour JOSEPH.", tags: ["Mario"] },
    { format: "short", lien: "https://www.youtube.com/shorts/VuGE2sisNJU", chaine: "cl3o", vues: 48135, likes: 2025, titre: "Pourquoi Rick voyage pas dans le temps pour ressusciter Diane ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/1goYFbedTQU", chaine: "Kapy", vues: 48072, likes: 1884, titre: "Comment devenir invincible dans Minecraft !", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/47gseiQ7hAQ", chaine: "cl3o", vues: 47116, likes: 1820, titre: "Les amis de Tedd sont des ANDROIDES dans Rick et Morty ?", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/puiPdqMgVzo", chaine: "cl3o", vues: 44883, likes: 1887, titre: "Jerry est en fait pas du tout un looser dans Rick et Morty !!", desc: "Short pour cl3o.", tags: ["Rick et Morty"] },
    { format: "short", lien: "https://www.youtube.com/shorts/k8zkGzAZ1oQ", chaine: "Kapy", vues: 41109, likes: 929, titre: "Lave en approche, que faire ?!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/5V_Xc0gsb7c", chaine: "Kapy", vues: 19623, likes: 738, titre: "Cette structure Minecraft est INCROYABLE !!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/2Yh9cIAhvFQ", chaine: "Cover", vues: 16356, likes: 293, titre: "On peut PLUS jouer à Minecraft ?!?", desc: "Short pour Cover.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/YMCTgJ-_HLw", chaine: "azurayte", vues: 16353, likes: 565, titre: "Le métier des Mugiwara dans la vraie vie", desc: "Short pour azurayte.", tags: ["One Piece"] },
    { format: "short", lien: "https://www.youtube.com/shorts/12uaXPhMFOA", chaine: "azurayte", vues: 16102, likes: 555, titre: "Est que Baggy aura un power up ?", desc: "Short pour azurayte.", tags: ["One Piece"] },
    { format: "short", lien: "https://www.youtube.com/shorts/P8uVH0wrmEg", chaine: "Kapy", vues: 5102, likes: 181, titre: "Duel de LUCKY BLOCKS CHANCEUX !!", desc: "Short pour Kapy.", tags: ["Minecraft"] },
    { format: "short", lien: "https://www.youtube.com/shorts/xHyZSxVaXzE", chaine: "Les Epaules sur la Tête", vues: 4354, likes: 53, titre: "Ce réflexe quotidien te rend paranoïaque.", desc: "Short pour Les Epaules sur la Tête.", tags: [] },
  ],

  // Playlists portfolio : colle le lien de la playlist (avec list=...)
  playlists: [
    { lien: "https://www.youtube.com/watch?v=75HPL-Dz1yA&list=PLJPI45nGplvY", titre: "Shorts", desc: "Tous mes formats verticaux à la suite." },
  ],

  // Process (brouillon à corriger) : ce qui te rend différent, étape par étape
  process: [
    { titre: "Le brief", texte: "Tu m'envoies tes rushs, ta chaîne et 2-3 vidéos que tu aimes. Je cale le ton, le format et le public visé avant de toucher à quoi que ce soit." },
    { titre: "Le hook", texte: "Les 3 premières secondes décident de tout. Je cherche le moment le plus fort de tes rushs et je construis le début autour." },
    { titre: "Le rythme", texte: "Je coupe chaque blanc, chaque hésitation. Zooms, textes et changements de plan tombent pile pour garder l'attention jusqu'à la fin." },
    { titre: "Le son", texte: "Musique, SFX et mixage : le sound design fait la moitié de l'émotion, je le traite comme une partie du montage, pas comme un bonus." },
    { titre: "La livraison", texte: "Tu reçois la vidéo prête à publier. Tu me fais tes retours, j'ajuste jusqu'à ce que tu sois content." },
  ],

  // Offres : prix affichés tels quels ; « inclus » = brouillon à corriger
  offres: [
    { nom: "Short", prix: "15 – 20 €", unite: "par short", inclus: ["Format vertical 9:16", "Hook travaillé dès la 1re seconde", "Sous-titres animés", "Sound design et SFX", "Prêt à publier"] },
    { nom: "Vidéo longue", prix: "5 – 10 €", unite: "par minute de vidéo finale", inclus: ["Dérush de tes rushs", "Montage rythmé, sans temps mort", "Motion design (titres, zooms, textes)", "Musique et sound design"] },
    { nom: "Sur mesure", prix: "On en parle", unite: "plusieurs vidéos, contrat au mois…", inclus: ["Volume régulier de shorts ou de vidéos", "Même style d'une vidéo à l'autre", "Tarif adapté au volume"] },
  ],

  // Témoignages / avis : UNIQUEMENT de vrais retours, avec l'accord de la personne.
  // lien (optionnel) : lien YouTube d'un témoignage vidéo → affiché en lecteur.
  // afficherAvis: false → la section est masquée sur le site.
  afficherAvis: false,
  // Tant que "aRemplacer" est à true, la carte s'affiche comme un emplacement vide.
  avis: [
    { nom: "Nom du client", chaine: "@chaine", note: 5, texte: "Avis à remplacer par un vrai retour client.", aRemplacer: true },
    { nom: "Nom du client", chaine: "@chaine", note: 5, texte: "Avis à remplacer par un vrai retour client.", aRemplacer: true },
    { nom: "Nom du client", chaine: "@chaine", note: 5, texte: "Avis à remplacer par un vrai retour client.", aRemplacer: true },
  ],
};
