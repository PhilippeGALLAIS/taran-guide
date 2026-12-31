/* ---------- Contenu : une entrée par tuile du sommaire ---------- */
const PAGES = {
 live:{ico:"🎯",nom:"C50 Live",court:"Compter les impacts en direct avec la caméra.",
  chapo:"Posez le téléphone devant la cible : TARAN+ voit chaque nouvel impact et tient le compte pour vous.",
  etapes:[
   {t:"Choisir la cible, le calibre et l'arme",x:"Sélectionnez la cible, le calibre et l'arme de votre râtelier, puis le nombre de coups attendus par photo.",s:"img:reglages"},
   {t:"Chronométrer mes coups",x:"En option, le micro note l'instant de chaque coup. Avec une arme apprise, les tirs des voisins sont ignorés. Avec une arme du râtelier, la sensibilité du micro se règle d'office selon son calibre ; sans arme, choisissez Tir réel, Airsoft / bruit faible ou Manuel. Les temps partent dans l'Analyse avec la série. Si l'appli entend plus de coups qu'elle ne trouve d'impacts, elle propose de chercher les impacts manquants sur la photo.",s:"img:livechrono"},
   {t:"Une série chronométrée",x:"Avec le chrono, un écran s'affiche avant chaque photo. Touchez « Début de série » : un décompte de 3 s puis un bip donnent le départ, et le compteur montre les coups entendus (par exemple 3 / 5). Un écho pris pour un coup ? « Annuler le dernier tir ». La photo s'ouvre 5 s après le dernier coup, ou tout de suite avec « Fin de série ».",s:"seriechrono"},
   {t:"Cadrer la cible",x:"Mettez la cible ENTIÈRE dans le repère. Le cadre devient vert quand elle est bien reconnue, rouge sinon.",s:"img:cadre"},
   {t:"Photographier : TARAN+ compte",x:"Chaque impact détecté est marqué. Touchez un impact pour le retirer, une zone vide pour en ajouter un.",s:"img:estim1"},
   {t:"Voir le score estimé",x:"Le score et la répartition par zone s'affichent. Estimation rapide : pour l'enregistrer, passez par l'analyse.",s:"img:estim2"}],
  note:""},
 analyse:{ico:"🔍",nom:"Analyse de cible",court:"Analyser une photo de cible déjà tirée.",
  chapo:"Prenez une photo (ou choisissez-en une) : TARAN+ détecte les impacts et calcule score et groupement.",
  etapes:[
   {t:"Créer une séance",x:"Lieu, arme, distance et calibre : seul le calibre est obligatoire.",s:"img:seance"},
   {t:"Ajouter une cible",x:"Une nouvelle séance est vide. Le bouton orange ajoute une cible, avec une photo ou une image de la galerie.",s:"img:seancevide"},
   {t:"Recadrer la photo",x:"Faites glisser les coins du cadre orange pour ne garder que la cible, puis validez.",s:"img:recadre"},
   {t:"Calibrer l'échelle",x:"Vous placez deux points de distance connue sur la cible. C'est ce qui donne les vrais millimètres.",s:"img:calibpose",lien:"calibrage"},
   {t:"Indiquer le nombre de coups",x:"La détection est limitée à ce nombre d'impacts : les plus fiables sont gardés en priorité.",s:"img:nbcoups"},
   {t:"Vérifier les impacts",x:"Les impacts détectés sont cerclés. Les moins sûrs apparaissent en rouge : vous pouvez les retirer ou en ajouter.",s:"img:detect"},
   {t:"Voir le score",x:"Le bouton Score détaille le total, la moyenne par coup, les dix et les mouches, zone par zone. Sur les cibles ISSF carabine 50 m et 300 m, les points se comptent avec la jauge ISSF (5,6 mm et 8,00 mm), quel que soit le calibre ; carabine à air 10 m : mouche seulement si le point est entièrement emporté. Les autres cibles (C50, TAR, fédérales) gardent le calibre réel et la règle du cordon. Si vous avez déjà tiré ce type de cible avec la même arme, une courbe compare vos séances.",s:"img:score"},
   {t:"Enregistrer la cible",x:"La cible validée rejoint la séance, avec sa miniature et son nombre d'impacts.",s:"img:seancecible"},
   {t:"Statistiques de groupement",x:"Les impacts sont tracés autour du centre, une couleur par série du C50 Live : touchez une série dans la légende pour la mettre en avant. Saisissez la distance de tir pour avoir aussi des MOA.",s:"img:grp1"},
   {t:"L'ellipse 90 %",x:"Une ellipse entoure environ 90 % des impacts. Son grand axe, en pointillé, montre dans quel sens le groupe s'étire, avec sa taille en mm sous le nuage (ou « groupe presque rond »).",s:"img:ellipse"},
   {t:"Le radar de dispersion",x:"Le bouton Nuage / Radar bascule sur le radar : 16 secteurs autour du centre du groupement et 3 anneaux (proche, moyen, loin). Le côté où partent vos coups se voit d'un coup d'œil.",s:"img:radar"},
   {t:"Les chiffres du groupement",x:"Écart extrême, rayon moyen, CEP 90, écart-type, surface et point moyen d'impact par rapport au centre.",s:"img:grp2"},
   {t:"Le réglage optique",x:"Le groupe décalé est converti en clics de correction, selon la distance et la valeur d'un clic de votre organe de visée. À partir de 10 impacts, si un coup est parti très loin du groupe, l'interrupteur « Sans les coups écartés » recalcule les clics sans lui : les coups écartés sont barrés en gris.",s:"img:reglageopt"},
   {t:"Lire le bilan de la séance",x:"Progression photo par photo, estimation Live comparée à l'analyse précise, moyenne par impact. Si vos coups ont été chronométrés dans le C50 Live, la durée de chaque photo s'affiche à côté de son score.",s:"img:bilan"},
   {t:"Le rythme de tir",x:"La carte « Rythme de tir » donne l'écart moyen entre deux coups et sa régularité. Une photo où des voisins ont pu être entendus n'est pas comptée : sa durée est remplacée par un tiret et la carte indique sur combien de photos le calcul est fait.",s:"img:rythme"},
   {t:"Une note de séance",x:"La carte « Note de séance » (crayon) garde vos remarques : conditions, réglages, ressenti. Elle est reprise dans le PDF.",s:"note"},
   {t:"Partager mon bilan",x:"Le bouton Partager crée des images de votre séance : Publication (4:5), Story (9:16) ou Carrousel de plusieurs images (score, groupement, progression, rythme). Partagez-les ou enregistrez-les dans la galerie. Gratuit.",s:"img:partageseance"},
   {t:"Exporter en PDF",x:"Le PDF reprend tout le bilan : arme, calibre, chiffres clés, progression sur vos dernières séances, temps des coups, une page par cible avec les impacts numérotés, vos notes et le réglage optique. Réservé à la version Pro.",s:"img:pdfseance"}],
  note:""},
 calibrage:{ico:"📏",nom:"Calibrage",court:"Donner l'échelle à la photo pour avoir des mm exacts.",
  chapo:"Le calibrage dit à TARAN+ combien de millimètres font deux points de la photo. Regardez l'animation.",
  etapes:[
   {t:"L'animation d'aide",x:"À chaque calibrage, l'appli montre où poser les repères : de part et d'autre de la référence de la cible.",s:"img:calibdialog"},
   {t:"Poser le premier repère",x:"Touchez le bord gauche de l'anneau de référence de la cible.",s:"calibrage",p:1},
   {t:"Poser le second repère",x:"Touchez le bord droit, bien en face du premier, sur le même anneau.",s:"calibrage",p:2},
   {t:"L'échelle est fixée",x:"TARAN+ affiche la distance (ici 200 mm). Tous les résultats en découlent.",s:"calibrage",p:3},
   {t:"Sur une vraie cible",x:"Glissez les repères pour ajuster, puis touchez Terminer. Vous pouvez recalibrer à tout moment.",s:"img:calibpose"}],
  note:"Astuce : plus les deux repères sont éloignés, plus le calibrage est précis."},
 timer:{ico:"⏱️",nom:"Shot timer",court:"Chronomètre de tir : libre, 3 s / 7 s, olympique, Match TAR, Five to Go, Drills.",
  chapo:"Un vrai timer de stand : bip de départ, temps de chaque coup, bilan de série.",
  etapes:[
   {t:"Choisir le mode",x:"Libre, pistolet 3 s / 7 s, vitesse olympique, Match TAR, Five to Go ou Drills. Chaque tuile rappelle son principe. Plus bas, la tuile « Apprendre mon arme » sert à reconnaître le son de votre arme. TSV / IPSC et Tir à sec ont leur propre page dans ce guide.",s:"img:timer"},
   {t:"Régler l'entraînement",x:"Nombre de coups, départ immédiat, fixe ou aléatoire, par time et arrêt après silence : tout se règle avec des curseurs ou les boutons − / +. Les réglages sont rangés en blocs repliables (A Programme, B Assistance, C Arme et suivi) et « + Enregistrer » garde jusqu'à 3 profils.",s:"img:libre"},
   {t:"Les modes de compétition",x:"Pistolet 3 s / 7 s, vitesse olympique et Five to Go ont leurs propres réglages, rangés dans les mêmes blocs, avec leurs profils. C50 Live peut compter les points entre les séries. En fin de passe 3 s / 7 s, « Partager mon bilan » crée une image du score. Le résultat d'un Five to Go se partage de la même façon.",s:"img:t37"},
   {t:"Une case par coup",x:"En pistolet 3 s / 7 s et en vitesse olympique, chaque coup a sa case : elle reçoit son temps dès qu'il est entendu. La barre montre le temps qu'il reste. Vert : tirez. Rouge : cible masquée. Ambre : attention.",s:"img:t37run"},
   {t:"Les plaques du Five to Go",x:"Chaque coup entendu allume une plaque avec son temps, le S est la stop plate. Les cases du haut gardent le temps de chaque passage. À la fin, une barre par passage montre le meilleur et celui qui est retiré.",s:"img:fiverun"},
   {t:"Départ au bip, temps par coup",x:"Le micro chronomètre chaque coup. En Shot timer libre, « Coup 1 » donne votre temps de réaction depuis le bip et « Coups entendus : n sur N » le compte. Moyenne, meilleur et plus lent coup sont calculés, puis suivis dans Historique & progression.",s:"timer"},
   {t:"Le résultat",x:"En grand, le temps du dernier coup. En dessous, votre temps de réaction, la frise des coups et l'écart entre chacun : le plus court en vert, le plus long en rouge. Une courbe compare ensuite vos séries tirées avec la même arme.",s:"img:libreres"},
   {t:"Apprendre mon arme",x:"Choisissez l'arme, puis tirez 5 coups, un à la fois, en validant chacun. « Valider » prend le dernier son entendu ; si un voisin a tiré en même temps, écartez-le et tirez à nouveau. Ensuite, le Shot timer et le C50 Live ignorent les tirs qui ne ressemblent pas à votre arme, doublettes comprises. Les armes à air (plombs et airsoft) ont leur propre filtre : une arme à air apprise avant la version 1.2 s'affiche « à apprendre », il suffit de la réapprendre. Avec une montre connectée, les tirs sont validés tout seuls.",s:"img:apprendre"},
   {t:"Un profil qui s'affine seul",x:"Chaque série propre (le bon nombre de coups, tous reconnus, aucun parasite) affine le profil. Si vous changez de stand ou de munitions et que des coups sont ignorés à tort, utilisez « Réapprendre ».",s:"img:apprendre"}],
  note:"Le son est analysé en direct : il n'est jamais enregistré. Le profil d'une arme n'est qu'une petite valeur gardée sur votre téléphone. Avec une montre Wear OS, vos tirs sont aussi confirmés par le recul au poignet : voir la page Montre connectée."},
 tar:{ico:"🎖️",nom:"Match TAR",court:"Simuler un match TAR 830, 831 ou 832 sur un seul pas de tir.",
  chapo:"Les épreuves de tir aux armes réglementaires de la FFTir, de l'installation au bilan : ordres de tir à la voix, coups validés au micro, score avec C50 Live.",
  etapes:[
   {t:"Activer les épreuves TAR",x:"Dans Réglages › Langue et pays, l'option « Épreuves TAR 830 / 831 / 832 » est activée d'office en France. Elle ajoute la carte « Match TAR » au menu du Shot timer.",s:"img:tarpays"},
   {t:"Ouvrir le Match TAR",x:"Dans le menu du Shot timer, touchez la carte « Match TAR ».",s:"img:tarmenu"},
   {t:"Choisir l'épreuve",x:"830 Pistolet / Revolver et 832 Armes authentiques : essais, précision C50 puis gongs. 831 Vitesse réglementaire : séries de 20 s puis de 10 s. « Fiche règlement » résume les règles.",s:"img:tarepreuve"},
   {t:"Installer le stand",x:"Une seule C50 ou deux cibles. Les gongs peuvent être simulés par un carré de 200 mm au centre de la C50, ou ce sont de vrais gongs que vous cochez à la main. « + Enregistrer » garde jusqu'à 3 profils.",s:"img:tarinstall"},
   {t:"L'assistance du match",x:"Le Shot timer valide chaque coup entendu dans le temps. C50 Live s'ouvre tout seul après « Stop » pour compter la série sur la photo de la cible.",s:"img:tarassist"},
   {t:"Son, micro et options",x:"Ordres de tir à la voix (« Chargez », « Tirez », « Stop »), annonces d'étapes, vibration et décalage du casque Bluetooth. Les pénalités hors temps du règlement sont toujours appliquées.",s:"img:taroptions"},
   {t:"Vérifier avant de démarrer",x:"Le déroulé de l'épreuve se déplie en haut. Chaque bloc se replie sur un résumé d'une ligne : un coup d'œil suffit avant « Démarrer le match ».",s:"img:tarresume"},
   {t:"La précision",x:"10 coups en 7 minutes, en deux chargeurs de 5. Chaque coup validé remplit sa case avec son temps ; le contour vert indique que le temps court. Après le 5e coup, le micro attend la « Pause rameneur » ou « Continuer sans pause ». Si vous touchez « Continuer » avant que C50 Live ait compté la série, l'appli demande confirmation.",s:"img:tarprecision"},
   {t:"Les gongs",x:"Séries de 5 coups en 20 s puis en 10 s. Annuler la série reste possible tant qu'elle n'est pas finie ; SKIP passe à l'étape suivante.",s:"img:targongs"},
   {t:"Corriger une série déjà validée",x:"Une tache prise pour un impact ? « ✎ Modifier une série validée » liste les séries déjà comptées. Choisissez celle à corriger.",s:"img:tarchoix"},
   {t:"Les impacts de la série",x:"Chaque impact est placé sur la cible avec ses points. « Modifier » propose de le remplacer par le vrai impact, ou de le retirer (coup hors cible, 0 point).",s:"img:tarcorr"},
   {t:"Remplacer par le vrai impact",x:"Touchez la cible là où se trouve le vrai trou : ses points sont calculés, l'ancien impact reste en gris. Le nombre de coups de la série ne change pas.",s:"img:tarremplacer"},
   {t:"Enregistrer la correction",x:"La ligne corrigée apparaît en vert, avec « Annuler ». « Enregistrer » recalcule la série, les pénalités et le score du match.",s:"img:tarremplace"},
   {t:"Corriger les gongs",x:"Pour une série de gongs, cochez simplement les gongs tombés.",s:"img:targongcorr"},
   {t:"Le bilan du match",x:"Score sur 200, points de chaque phase, coups hors temps, pénalités, temps du 1er coup et groupement sur la cible papier.",s:"img:tarbilan"},
   {t:"Le détail de chaque série",x:"Une frise par série montre l'instant de chaque coup jusqu'au « Stop », avec le 1er coup, l'écart moyen et le dernier coup.",s:"img:tarseries"},
   {t:"Partager et exporter",x:"En fin de bilan : une note de match (crayon), « Partager mon bilan » en images (un nouveau record de l'épreuve est signalé) et « Exporter en PDF » sur une page, avec la cible du groupement et une mini-cible par série (Pro).",s:"img:partagetar"},
   {t:"Mes matchs TAR",x:"Historique & progression › Timer › Match TAR : chaque match est gardé, rangé par mois. Touchez un match pour rouvrir son bilan, glissez-le à gauche pour le supprimer.",s:"img:tarmatchs"},
   {t:"Votre progression par épreuve",x:"Courbe des derniers matchs, meilleur score, moyenne et moyenne par phase. Le point faible du moment est signalé.",s:"img:tarprog"},
   {t:"Comparer 2 ou 3 matchs",x:"Cochez 2 ou 3 matchs : le meilleur de chaque ligne est en vert, l'écart compare le plus récent au plus ancien, et les groupes sont superposés sur une même cible.",s:"img:tarcomparer"}],
  note:"Le match se tire sur un seul pas de tir. Les impacts de chaque étape sont mémorisés : pastiller la cible entre les étapes est recommandé, pas obligatoire."},
 drills:{ico:"♥️",nom:"Drills",court:"Exercices chronométrés sur la C50 : le 5♥ et La boussole.",
  chapo:"Des exercices courts et notés, tirés sur une seule C50 : le Shot timer donne le départ, C50 Live compte les points par zone, et chaque drill est gardé pour suivre vos progrès.",
  etapes:[
   {t:"Ouvrir les Drills",x:"Dans le menu du Shot timer, touchez la tuile « Drills ». Elle rappelle le nombre de drills faits et votre dernier score.",s:"img:drmenu"},
   {t:"Choisir un drill",x:"Chaque carte résume le drill, votre dernier score et votre record 🏆. D'autres drills viendront s'ajouter ici.",s:"img:drtuiles"},
   {t:"Le 5♥ : le principe",x:"5 runs de 5 tirs, de l'As au 5♥, sur une seule C50. 2 passages : 1:45 par run, puis 0:45. Chaque carte a ses zones : l'As au centre, le 2 en haut à gauche et en bas à droite, le 3 en haut, au milieu et en bas, le 4 dans les quatre quarts, le 5 dans les quarts et au centre.",s:"img:dr5install"},
   {t:"Les points",x:"5 points par tir dans une zone, 5 de moins par zone non touchée, 25 au plus par run et jamais moins de 0. Le passage est noté sur 125.",s:"img:dr5install"},
   {t:"L'assistance du drill",x:"Le Shot timer date chaque coup au micro, C50 Live compte les zones sur une photo après chaque run. En options : ordres à la voix ou bips, annonces, vibration, décalage du casque Bluetooth, et l'arme à créditer des coups tirés.",s:"img:dr5options"},
   {t:"Attention…",x:"Le run est annoncé, les zones à toucher sont dessinées en rouge en haut de l'écran. Le chrono attend l'ordre « Tirez ».",s:"img:dr5attention"},
   {t:"Tirez !",x:"Le temps défile, chaque coup entendu remplit sa case avec son temps. Le run s'arrête tout seul au 5e coup, ou avec « Fin du run ».",s:"img:dr5run"},
   {t:"Le comptage C50 Live",x:"3 s après la fin du run, C50 Live s'ouvre : les impacts dans une zone sont en vert, les autres en rouge, et le score du run s'affiche. Vous pouvez ajouter, retirer ou déplacer un impact.",s:"img:dr5live"},
   {t:"Au 2e passage",x:"Les impacts du même run au 1er passage sont rappelés en bleu : vous voyez d'un coup d'œil si vous groupez aussi bien en allant plus vite.",s:"img:dr5live2"},
   {t:"Compter à la main",x:"Sans C50 Live, ou pour corriger, indiquez le nombre de tirs dans chaque zone avec − et +. Le score du run se calcule tout seul.",s:"img:dr5saisie"},
   {t:"Le bilan du passage",x:"Score sur 125, comparaison avec votre dernier passage identique et votre record, puis le détail par run : points, temps du 1er coup et écart moyen entre les coups. Une courbe suit vos passages.",s:"img:dr5bilan"},
   {t:"Le bilan des 2 passages",x:"Les deux tours côte à côte, run par run, et une frise des temps de chaque run : on voit où la vitesse fait perdre des points.",s:"img:dr5bilan2"},
   {t:"Partager et exporter",x:"En fin de bilan : une note (crayon), « Partager mon bilan » en carrousel d'images (une image par run) et « Exporter en PDF » sur 2 pages.",s:"img:partagedrill"},
   {t:"La boussole : le principe",x:"8 runs de 5 tirs. Chaque run, une direction (N, N-E, E, S-E, S, S-O, O, N-O) est tirée au hasard et annoncée une seule fois. La zone est un cercle de la taille du 7, centré sur l'anneau du 6. 1:00 par run, réglable de 0:05 à 2:00. Score sur 200.",s:"img:drbinstall"},
   {t:"Trouver la bonne zone",x:"La direction s'affiche avec sa zone au moment de l'ordre « Tirez ». Le comptage se fait comme pour le 5♥, avec C50 Live ou à la main.",s:"img:drbrun"},
   {t:"La rose des points",x:"Le bilan dessine vos points par direction : vert pour 20 et plus, ambre de 10 à 15, rouge en dessous de 10. Vos points faibles sont nommés.",s:"img:drbbilan"},
   {t:"Mes drills",x:"Historique & progression › Timer › Drill 5♥ : chaque drill est gardé. Touchez-le pour rouvrir son bilan, glissez-le à gauche pour le supprimer. La courbe suit vos deux tours.",s:"img:drmes"},
   {t:"Mes boussoles",x:"Même principe avec le filtre « La boussole » : la liste de vos boussoles, votre record et votre moyenne.",s:"img:drmesb"},
   {t:"Comparer 2 ou 3 drills",x:"Cochez 2 ou 3 drills : points de chaque tour, perte entre les tours, temps et zones manquées, puis le détail run par run. Le run qui progresse le moins est signalé.",s:"img:drcomparer"}],
  note:"Tous les impacts restent sur la même C50 jusqu'à la fin du drill : pas besoin de pastiller entre les runs."},
 sequences:{ico:"🏃",nom:"Stages TSV / IPSC",court:"Créer ses stages, les chronométrer et calculer le Hit Factor.",
  chapo:"Décrivez votre stage étape par étape : TARAN+ le chronomètre, calcule votre Hit Factor et montre où vous gagnez du temps.",
  etapes:[
   {t:"Vos séquences",x:"Shot timer › TSV / IPSC : un stage se compte en points et en temps (Hit Factor), un drill au temps seulement. Touchez une séquence pour la lancer.",s:"img:sqliste"},
   {t:"Créer un stage",x:"Donnez un nom, choisissez l'arme dans le râtelier, puis ajoutez les étapes : tir, déplacement, rechargement, à genoux, changement d'arme… Sans arme choisie, c'est celle de l'écran du timer qui sert.",s:"img:sqedit"},
   {t:"Régler les étapes",x:"Pour chaque tir, indiquez les cartons (2 impacts chacun), le métal et les no-shoots. Choisissez ensuite Minor ou Major, puis le type de départ.",s:"img:sqetapes"},
   {t:"Des drills connus",x:"« Bibliothèque de drills » : Bill Drill, Blake Drill, El Presidente, Mozambique… avec les cibles, le déroulé et la position de départ. « Ajouter à mes séquences » en fait une séquence que vous pouvez modifier.",s:"img:sqbiblio"},
   {t:"Les commandements IPSC",x:"Dans la séquence, « Commandements IPSC » : « Court » annonce « Are you ready? », « Standby », puis le bip 1 à 4 s après. « Complet » suit tous les ordres, du chargement à la mise en sécurité. C'est pour l'entraînement : en club ou en match, l'arbitre commande.",s:"img:sqordres"},
   {t:"Tirer le stage",x:"En haut, chaque étape a sa case : celle en cours est encadrée. Le nombre de coups est libre : le chrono s'arrête après 10 s sans tir, ou avec « Arrêter », et garde le temps du dernier tir. Un drill s'arrête au nombre de coups prévu.",s:"img:sqrun"},
   {t:"Le bilan",x:"Temps, réaction et durée de chaque étape, avec l'écart sur vos meilleurs temps. Un bruit a été pris pour un tir à la fin ? « Retirer le dernier coup » corrige le temps. « Partager mon bilan » en fait une image, comme pour le total d'un match. Chaque étape a sa barre ; le trait noir marque votre meilleur temps.",s:"img:sqbilan"},
   {t:"Votre niveau",x:"Pour les drills connus qui ont des temps de référence, le bilan donne votre niveau et le temps à gagner pour le suivant. Les points perdus comptent comme du temps en plus.",s:"img:sqniveau"},
   {t:"Points et Hit Factor",x:"Saisissez les A, C, D, Miss, le métal tombé, les no-shoots et les procédures. Le Hit Factor est le total des points divisé par le temps.",s:"img:sqpoints"},
   {t:"Votre progression",x:"La courbe suit votre Hit Factor ou votre temps. Le run idéal additionne vos meilleurs temps de chaque étape.",s:"img:sqprog"},
   {t:"Comparer 2 runs",x:"Cochez 2 runs : temps de chaque étape, points et Hit Factor s'affichent côte à côte.",s:"img:sqcomp"},
   {t:"Clubs et matchs",x:"Rangez jusqu'à 30 stages dans un club ou un match, dans l'ordre où vous les tirez. Un même stage peut être dans plusieurs listes.",s:"img:sqclub"},
   {t:"Le résultat d'un match",x:"Touchez un match : stages à tirer, points à saisir et temps total. Le premier run tiré depuis la création du match compte ; touchez un stage pour en choisir un autre.",s:"img:sqmatch"},
   {t:"Le total du match",x:"« Saisir les HF des premiers » : recopiez des résultats du club le meilleur Hit Factor de chaque stage dans votre division. TARAN+ calcule vos points et votre total, et montre où vous en perdez le plus.",s:"img:sqhf"},
   {t:"Envoyer à la montre",x:"« Envoyer à la montre » copie un stage, un club ou un match. « Sur la montre » s'affiche quand la montre a confirmé.",s:"img:sqmenu"},
   {t:"Tirer avec la montre seule",x:"Sur la montre, ouvrez « Mes stages », choisissez un stage, puis « DÉMARRER » : elle chronomètre sans téléphone. « Saisir les points » note les impacts au poignet. Le run arrive sur le téléphone quand vous ouvrez Shot timer › TSV / IPSC.",s:"montre",p:5}],
  note:"Règles IPSC (TSV en France) : comptage Comstock, les 2 meilleurs impacts comptent par carton. Page valable à partir de la version 1.2.40 de TARAN+."},
 tirasec:{ico:"🔁",nom:"Tir à sec",court:"Arme vide : la montre mesure vos rechargements, dégainés et changements de cible.",
  chapo:"Entraînez-vous chez vous, arme vide : la montre donne le départ, mesure vos gestes et montre où passe le temps.",
  etapes:[
   {t:"Ouvrir Tir à sec",x:"Shot timer › Tir à sec : vous tirez sans munition et la montre mesure vos gestes. Il faut une montre Wear OS avec TARAN+ : voir la page « Montre connectée ».",s:"img:astuile"},
   {t:"L'arme vide, toujours",x:"Chambre vérifiée, chargeurs vides, aucune munition dans la pièce, canon vers une direction sûre. Avec une arme en .22 LR, utilisez une cartouche inerte.",s:"img:asmenu"},
   {t:"Choisir l'exercice",x:"« Rechargement », « Changement de cible », « Dégainé » ou « Enchaînement ». Le déroulé s'affiche sous votre choix : position de départ, puis gestes à faire.",s:"img:asmenu"},
   {t:"Régler la séance",x:"Choisissez l'arme et le nombre de répétitions : − et + vont de 5 en 5, ou touchez le nombre pour l'écrire. « Bip du téléphone » accompagne la vibration de la montre : laissez l'écran ouvert et montez le volume.",s:"img:asreglages"},
   {t:"Lancer sur la montre",x:"« Lancer sur la montre » ouvre l'exercice à votre poignet. Vérifiez que l'arme est vide, puis touchez « Vérifié ».",s:"img:asmverif"},
   {t:"Se remettre en place",x:"Avant chaque répétition, prenez votre temps. Touchez « Je suis prêt » : le départ (vibration et bip) arrive 3 à 5 secondes plus tard. L'anneau a une case par répétition.",s:"img:asmpret"},
   {t:"Lire votre temps",x:"La montre affiche le temps et ses étapes. « Suivante » le garde, « Écarter » le retire. « Pas reconnu » : la répétition ne compte pas, refaites-la.",s:"img:asmtemps"},
   {t:"Suivre sur le téléphone",x:"Laissez l'écran « Tir à sec » ouvert : il suit la montre en direct. Le temps s'affiche en grand, avec ses étapes, puis vos répétitions côte à côte.",s:"img:asdirect"},
   {t:"Le bilan",x:"La séance arrive sur le téléphone : temps médian, meilleur temps et « Où passe le temps », étape par étape. La courbe suit vos séances du même exercice avec la même arme. En haut, l'écart avec votre séance précédente.",s:"img:asbilan"},
   {t:"Les défauts du rechargement",x:"Montre à la main forte : TARAN+ cherche les bras restés tendus. Montre à la main faible : la culasse fermée trop tôt. Chaque défaut vu est compté et expliqué. Cette recherche est encore à l'essai.",s:"img:asdefauts"},
   {t:"Rengainer sans se presser",x:"Quand vous partez de l'étui, TARAN+ vérifie que vous gardez l'arme en place une seconde après le dernier clic. La remise à l'étui n'est jamais chronométrée.",s:"img:asarret"},
   {t:"Créer votre drill",x:"« + Créer un drill » : choisissez le départ (à l'étui, à 45° ou en visée), puis ajoutez les gestes : clic, rechargement, autre cible, déplacement, genou. Le drill finit toujours par un clic.",s:"img:asdrill"},
   {t:"Le bilan d'un drill",x:"Le temps de chaque partie, et « Gestes vus par la montre » : déplacements et mises à genou, faits ou oubliés. Pour le genou, ce n'est qu'une indication.",s:"img:asdrillbilan"},
   {t:"Retrouver vos séances",x:"« Mes séances » les range par mois. Filtrez par exercice et par arme, puis touchez une séance pour rouvrir son bilan.",s:"img:asseances"},
   {t:"Partager",x:"« Partager mon bilan » crée une image avec votre temps médian. Vos défauts n'y figurent jamais.",s:"img:aspartage"}],
  note:"La reconnaissance est réglée sur un seul tireur, droitier : elle peut manquer certains de vos gestes. Elle mesure le temps, pas la précision. Page valable à partir de la version 1.2.82 de TARAN+."},
 montre:{ico:"⌚",nom:"Montre connectée",court:"Détecte automatiquement les tirs grâce aux mouvements de la montre.",
  chapo:"Avec TARAN+ sur une montre Wear OS (par exemple une Galaxy Watch), un son n'est compté comme votre tir que si la montre sent le recul au même moment. Les tirs des voisins sont écartés, et la montre affiche vos coups et lance vos séries.",
  etapes:[
   {t:"Installer TARAN+ sur la montre",x:"TARAN+ doit être installé sur la montre, reliée à votre téléphone. La liaison est directe entre la montre et le téléphone : rien ne passe par Internet.",s:"img:montreaccueil"},
   {t:"Activer la montre",x:"Réglages › Montre connectée : activez « Confirmer mes tirs avec la montre ». La ligne d'état indique si la montre est trouvée. Si la montre est trouvée mais ne répond pas, installez TARAN+ dessus.",s:"img:montrereglage"},
   {t:"Tester la montre",x:"Touchez « Tester la montre », puis faites un geste sec avec le bras qui porte la montre : « Choc reçu ✓ » confirme que tout fonctionne.",s:"img:montrereglage"},
   {t:"Vos tirs confirmés",x:"Dans tous les modes du Shot timer, le Match TAR, les drills et le C50 Live chronométré, un son n'est gardé que si la montre sent le recul au même moment. Les tirs des voisins, sans recul à votre poignet, sont écartés, et un son qui ne ressemble pas du tout à votre arme (culasse, geste) n'est pas compté, même avec un choc. Sous le résultat, une ligne indique « ⌚ n sons écartés ».",s:"img:montrecoup"},
   {t:"La pastille ⌚",x:"En haut des écrans, la pastille indique l'état de la montre : « Montre OK », « Absente » (rien ne change, le micro seul compte vos coups) ou « Ignorée ».",s:"pastille"},
   {t:"La montre entend aussi",x:"La montre a son propre micro. Un tir que le téléphone, posé trop loin, n'a pas entendu (airsoft, par exemple) est quand même compté si la montre l'entend et sent le recul.",s:"img:montrecoup"},
   {t:"Une arme sans recul",x:"Une arme à air sans culasse mobile ne donne aucun recul au poignet. Cochez « ⌚ Arme sans recul » dans sa fiche (Râtelier) : la montre est alors ignorée avec cette arme. Si la montre ne sent aucun recul sur 5 tirs, un bandeau vous le propose. Réglages › Montre connectée liste ces armes ; ✕ en retire une.",s:"pastille"},
   {t:"La télécommande",x:"La montre s'ouvre toute seule avec l'écran du mode et se ferme quand vous le quittez ou fermez l'appli. Poignet baissé, son écran s'atténue mais l'écoute continue ; l'icône TARAN+ du cadran y ramène. Shot timer libre : « Départ » lance la série depuis votre poignet. C50 Live chronométré : « Début série 1 », puis « Fin de série » si le nombre de coups n'est pas fixé.",s:"img:montrepret"},
   {t:"Le départ au poignet",x:"Au bip, la montre vibre et affiche « Tirez ! », à l'heure exacte du bip du téléphone. Ambre : tenez-vous prêt. Vert : tirez.",s:"img:montretirez"},
   {t:"Vos coups sur la montre",x:"Chaque coup s'affiche : son numéro, l'écart avec le précédent et un anneau qui se remplit. Au 1er coup, la montre donne votre temps de réaction depuis le bip. Quand le nombre de coups est fixé, l'anneau a une case par coup.",s:"img:montrecoup"},
   {t:"La fin de série",x:"La synthèse reste affichée, avec le meilleur écart et le bouton « Recommencer » qui relance une série sur le téléphone.",s:"img:montrefin"},
   {t:"Apprendre mon arme",x:"Montre au poignet, vos 5 tirs d'apprentissage sont validés tout seuls (son + recul). Ensuite, chaque tir confirmé par la montre affine le profil de votre arme. Sans recul détecté, les boutons Valider / Écarter restent là.",s:"img:apprendre"},
   {t:"Tirer avec la montre seule",x:"Sur la montre, ouvrez « Mes stages », choisissez un stage, puis « DÉMARRER » : elle chronomètre sans téléphone. « Saisir les points » note les impacts au poignet. Le run arrive sur le téléphone quand vous ouvrez Shot timer › TSV / IPSC.",s:"montre",p:5},
   {t:"S'entraîner sans munition",x:"Arme vide, la montre mesure aussi vos rechargements, vos dégainés et vos changements de cible : voir la page Tir à sec.",s:"img:asmtemps"}],
  note:"Portez la montre au poignet de votre choix : le recul est plus faible au poignet de soutien, mais il reste bien senti. Le téléphone garde le temps exact de chaque coup, la montre ne fait que confirmer."},
 diy:{ico:"🏁",nom:"DIY Five to Go",court:"Bonus : tracer un mini parcours de 4 cibles et une stop plate, avec simulateur.",custom:true,
  chapo:"",etapes:[],note:""},
 ratelier:{ico:"🔫",nom:"Râtelier",court:"Vos armes, leurs lots de munitions et leur calibre.",
  chapo:"Enregistrez vos armes une fois : elles se retrouvent dans toutes les fonctions.",
  etapes:[
   {t:"Vos armes",x:"Chaque arme affiche son type, son calibre et son nombre de coups au total.",s:"img:ratelier"},
   {t:"Ajouter une arme",x:"Nom, calibre, type d'arme et date d'achat. Le calibre règle la détection des impacts. Avec une montre connectée, la case « ⌚ Arme sans recul » s'affiche aussi.",s:"img:arme"},
   {fr:1,t:"France : trouver la fiche SIA",x:"Disponible à partir de la version 1.2.27. Dans votre compte SIA (sia.detenteurs.interieur.gouv.fr), ouvrez le râtelier, cliquez sur l'arme, puis sur « Générer la fiche situation de l'arme ». Un PDF est téléchargé. Dans TARAN+, le lien « Où trouver ce PDF ? » rappelle ce chemin et ouvre le site.",s:"img:arme"},
   {fr:1,t:"France : importer la fiche SIA",x:"Dans la fiche de l'arme, touchez « Importer la fiche SIA (PDF) » et choisissez le PDF. Vérifiez ce qui a été lu, puis « Remplir la fiche ». Le PDF est lu sur le téléphone puis oublié : votre nom et votre adresse ne sont pas repris.",s:"img:siaimport"},
   {fr:1,t:"France : la fiche complète",x:"Identité, caractéristiques et canon sont rangés en blocs repliables, comme sur la fiche du SIA. Vous pouvez aussi tout remplir à la main. Le numéro de série est chiffré et reste masqué. Avec un autre pays d'usage, la fiche reste courte.",s:"img:siafiche"},
   {t:"Vos records 🏆",x:"Sous chaque arme, votre meilleure moyenne de points par coup, une ligne par type de cible (les barèmes ne se comparent pas). Seules les séances de 10 coups ou plus liées à l'arme comptent.",s:"record"}],
  note:""},
 entretien:{ico:"🧽",nom:"Entretien",court:"Suivre le nettoyage et le nombre de coups tirés.",
  chapo:"TARAN+ cumule les coups par arme et vous prévient quand il est temps de nettoyer.",
  etapes:[
   {t:"Le suivi de toutes vos armes",x:"Pour chaque arme : coups tirés et jours écoulés depuis le dernier entretien, comparés aux seuils que vous choisissez.",s:"img:entretien1"},
   {t:"Régler les seuils d'une arme",x:"Fixez le nombre de coups et de jours avant entretien, puis activez la notification. « Marquer comme entretenue » remet les compteurs à zéro.",s:"img:entretien2"}],
  note:""},
 historique:{ico:"📈",nom:"Historique & progression",court:"Retrouver séances et courbes de progression, à comparer par arme et calibre.",
  chapo:"Trois onglets : Score, Groupement, Timer. Filtrez par arme et par période.",
  etapes:[
   {t:"Retrouver vos séances",x:"Les séances sont rangées par mois : le mois en cours et le précédent sont ouverts, les années passées regroupées. Chaque ligne montre le jour, l'heure, le calibre et l'arme.",s:"img:histo"},
   {t:"Suivre votre progression",x:"Trois onglets : Score, Groupement, Timer. Filtrez par arme, calibre et période. La flèche verte ▲ indique un progrès sur la séance précédente.",s:"img:progression"},
   {t:"L'onglet Groupement",x:"Suivez le rayon moyen, le CEP 90 ou l'écart extrême, par format de série et par période. Les séances restent rangées par mois en dessous.",s:"img:groupement"},
   {t:"Choisir les séries à comparer",x:"Sélectionnez 2 à 4 séries d'une même arme : chacune reçoit une couleur.",s:"img:compchoix"},
   {t:"Superposer les groupements",x:"Les impacts de chaque série sont superposés sur une même cible, avec un tableau : rayon moyen, écart extrême, décalage et dispersion. Le meilleur de chaque ligne est coché.",s:"img:compare"},
   {t:"Glisser vers la droite : Modifier",x:"Dans le journal des séances, faites glisser une ligne vers la droite pour la modifier.",s:"img:glisserD"},
   {t:"Modifier la séance",x:"Changez son nom, sa date et son heure. La date de la photo peut être reprise en un toucher.",s:"img:modifseance"},
   {t:"Glisser vers la gauche : Supprimer",x:"Une ligne glissée vers la gauche fait apparaître le bouton rouge Supprimer.",s:"img:glisserG"},
   {t:"Confirmer la suppression",x:"Une confirmation est demandée : la séance et toutes ses cibles (photos, calibrages, impacts) seront définitivement supprimées.",s:"img:suppr"},
   {t:"Les temps du Shot timer",x:"L'onglet Timer suit, par mode, le temps moyen par coup, la tendance et le classement des séries de la dernière passe. Vos matchs TAR et vos drills y sont aussi rangés. Les modes sans donnée se masquent seuls.",s:"img:timerhisto"},
   {t:"Les temps par arme",x:"Sous les modes, la section « Par arme » rappelle le profil audio appris de chaque arme. Dès que vous tirez avec, elle donne l'écart des doublettes et l'écart entre deux coups au C50 Live, avec leur évolution.",s:"img:timerarme"}],
  note:""},
 profil:{ico:"🪪",nom:"Mon profil",court:"Licence, certificat médical et autorisations, avec rappels d'échéance.",
  chapo:"Vos documents de tireur au même endroit, et un rappel avant chaque date de fin.",
  etapes:[
   {t:"Ouvrir Mon profil",x:"Page disponible à partir de la version 1.2.27 de TARAN+. Dans Réglages, touchez la tuile « Mon profil ». Votre empreinte ou le code du téléphone est demandé à chaque ouverture.",s:"img:regcat"},
   {t:"Votre fiche",x:"« Modifier » permet de saisir nom, prénom, alias et date de naissance. Ajoutez une photo ou un avatar si vous le souhaitez. Vos documents et leur durée restante s'affichent en dessous.",s:"img:pffiche"},
   {t:"Tireur",x:"La carte « Tireur » retient votre main forte et le poignet où vous portez la montre. La montre ne voit pas les mêmes gestes d'un poignet à l'autre.",s:"img:pftireur"},
   {t:"La licence de tir",x:"Ajoutez-la avec Scanner, Photo ou Fichier (image ou PDF). En France, le PDF se télécharge dans votre compte EDEN (eden.fftir.org), page Licence. Saisissez aussi sa date de fin, puis « Enregistrer ».",s:"img:pflicence"},
   {t:"Présenter un document",x:"Licence oubliée ? Ouvrez « Licence de tir » et touchez l'image : elle s'affiche en plein écran, même sans réseau. Le certificat médical fonctionne de la même",s:"img:pflicence"},
   {t:"Le certificat médical",x:"En France, saisissez la date écrite par le médecin : TARAN+ calcule la fin, un an plus tard. S'il est enregistré dans EDEN, vous le retrouvez dans « Mes informations ». Avec un autre pays d'usage, saisissez directement la date de fin. TARAN+ garde seulement cette date, pas le certificat.",s:"img:pfcertif"},
   {t:"Être prévenu à temps",x:"« M'alerter avant la fin » envoie une notification 30 jours avant. Changez ce délai avec − et +, ou coupez l'alerte. Autorisez les notifications quand le téléphone le demande.",s:"img:pfcertif"},
   {fr:1,t:"France : l'autorisation de détention",x:"Touchez la ligne « Autorisation de détention » pour la déplier. Une seule autorisation couvre vos armes de catégorie B. TARAN+ affiche le prochain rappel. « Tous les rappels » les montre tous : 6, 4, 3 et 1 mois avant la fin, dont la date limite de dépôt du dossier (3 mois avant).",s:"img:pfautor"},
   {fr:1,t:"France : trouver le PDF",x:"Dans votre compte SIA (sia.detenteurs.interieur.gouv.fr), ouvrez « Mes titres de détention », puis téléchargez le PDF de l'autorisation. Le lien « Où trouver ce PDF ? » vous y emmène.",s:"img:pfou"},
   {fr:1,t:"France : importer l'autorisation",x:"Touchez « Importer mon autorisation (PDF) » et vérifiez les dates lues avant d'enregistrer. Nom, naissance, adresse et numéro de l'autorisation ne sont pas repris, et le PDF n'est pas gardé. Sans PDF, choisissez « Saisir la date à la main ».",s:"img:pfimport"},
   {fr:1,t:"France : modifier l'autorisation",x:"Une fois la date enregistrée, « Modifier » ouvre un petit menu : importer un nouveau PDF, changer la date à la main, retrouver où est le PDF ou effacer l'autorisation.",s:"img:pfmenu"},
   {fr:1,t:"France : le bandeau d'accueil",x:"Dès 6 mois avant la fin, un bandeau orange apparaît sur l'accueil avec le nombre de jours restants. Il devient rouge une fois la date limite de dépôt passée. Il ne nomme ni arme ni autorisation.",s:"img:pfbandeau"},
   {fr:1,t:"France : dossier déposé",x:"Le bouton « Dossier déposé » apparaît 6 mois avant la fin. Touchez-le une fois le dossier envoyé : le bandeau et les rappels s'arrêtent. Ils reprennent à la date de fin si vous n'avez pas saisi la nouvelle date.",s:"img:pfdepose"}],
  note:"Tout est chiffré et reste sur votre téléphone. Mon profil fait partie de la sauvegarde protégée par mot de passe. Les rappels sont une aide : vérifiez toujours vos dates sur vos documents officiels."},
 reglages:{ico:"⚙️",nom:"Réglages",court:"Mon profil, langue, pays, cibles, thème, montre, sauvegarde.",
  chapo:"Les réglages généraux de l'application.",
  etapes:[
   {t:"Des catégories repliables",x:"Les réglages sont rangés en catégories : Au quotidien, Mes données et Avancé. Chacune se déplie d'un toucher et affiche un résumé de ses choix. Tout en haut, la tuile « Mon profil » a sa propre page dans ce guide.",s:"img:regcat"},
   {t:"Choisir la langue",x:"13 langues : français, anglais, allemand, espagnol, italien, portugais, néerlandais, polonais, tchèque, suédois, norvégien, danois et finnois. La langue s'applique tout de suite, sans redémarrer.",s:"img:langue"},
   {t:"Le pays d'usage",x:"Il propose les cibles de vos fédérations (France : FFTir, UFOLEP et ISSF). Avec la France, il ajoute aussi l'import des PDF du SIA et le suivi de l'autorisation de détention. Il ne change ni la langue, ni les unités, ni vos séances.",s:"img:pays"},
   {t:"Ma liste de cibles",x:"Touchez une cible pour l'ajouter à vos listes ou l'en retirer, ou le bouton d'une famille pour toutes ses cibles. « Rétablir » revient à la liste de votre pays.",s:"img:maliste"},
   {t:"Affichage et son",x:"Thème sombre, clair ou celui du système, trois tailles de texte, et le son de l'animation de lancement.",s:"img:reg1"},
   {t:"Munitions",x:"Le seuil d'alerte par défaut, utilisé tant qu'un calibre suivi n'a pas le sien. Un point rouge apparaît sur la tuile Râtelier dès qu'un calibre passe sous son seuil.",s:"img:regmun"},
   {t:"Montre connectée",x:"Activez la confirmation de vos tirs par une montre Wear OS, vérifiez son état et testez-la. Tout est expliqué dans la page Montre connectée.",s:"img:montrereglage"},
   {t:"Détection IA",x:"Le processeur (CPU) est utilisé par défaut, c'est le plus fiable. « Lancer le test » mesure la vitesse du CPU et de l'accélération matérielle (NNAPI) sur votre téléphone : vous choisissez ensuite.",s:"img:reg2"},
   {t:"Réinitialisation",x:"Râtelier, munitions, séances et historique, ou tout : chaque catégorie de données se remet à zéro séparément, avec une confirmation. Ces actions sont irréversibles.",s:"img:regreinit"},
   {t:"Sauvegarder et restaurer",x:"Un seul fichier chiffré par mot de passe contient armes, séances, munitions, réglages, photos et Mon profil. Idéal avant de changer de téléphone.",s:"img:reg3"},
   {t:"Place libérée tout seul",x:"À chaque ouverture, l'appli efface les PDF exportés et les photos non rattachées à une cible de plus de 7 jours, et les images de partage de plus d'un jour. Vos séances, cibles et bilans ne sont jamais touchés.",s:"purge"},
   {t:"Assistance",x:"Rien n'est envoyé sans votre action : un e-mail est préparé et vous le relisez avant l'envoi. La politique de confidentialité est accessible ici.",s:"img:reg4"}],
  note:""},
};
const ORDRE=["live","analyse","calibrage","timer","tar","drills","sequences","tirasec","montre","ratelier","entretien","historique","profil","reglages","diy"];

/* ---------- Scènes SVG ---------- */
function scene(type,p,france){
 if(type==="calibrage"){
  // p: 1 premier repère, 2 second, 3 distance. Animation CSS légère, rejouée à chaque étape.
  return `<svg viewBox="0 0 320 190" role="img" aria-label="${T("Animation : on pose deux repères sur la cible, la distance s'affiche")}">
   <circle cx="160" cy="95" r="80" fill="none" stroke="var(--cible)" stroke-width="2"/>
   <circle cx="160" cy="95" r="55" fill="none" stroke="var(--cible)" stroke-width="1.5" opacity=".6"/>
   <circle cx="160" cy="95" r="22" fill="var(--cible)"/>
   <circle cx="132" cy="70" r="4" fill="var(--impact)"/><circle cx="170" cy="112" r="4" fill="var(--impact)"/><circle cx="150" cy="104" r="4" fill="var(--impact)"/>
   <g style="opacity:${p>=1?1:0}"><circle cx="80" cy="95" r="8" fill="var(--vert)" opacity=".25"><animate attributeName="r" values="4;11;8" dur=".6s" fill="freeze"/></circle><circle cx="80" cy="95" r="4" fill="var(--vert)"/></g>
   <g style="opacity:${p>=2?1:0}"><circle cx="240" cy="95" r="8" fill="var(--vert)" opacity=".25"><animate attributeName="r" values="4;11;8" dur=".6s" fill="freeze"/></circle><circle cx="240" cy="95" r="4" fill="var(--vert)"/></g>
   ${p>=3?`<line x1="80" y1="95" x2="240" y2="95" stroke="var(--vert)" stroke-width="2" stroke-dasharray="5 4"><animate attributeName="stroke-dashoffset" from="160" to="0" dur=".8s" fill="freeze"/></line>
   <rect x="128" y="64" width="64" height="22" rx="11" fill="var(--vert)"/><text x="160" y="79" text-anchor="middle" style="fill:var(--sur-accent);font-weight:700;font-size:12px">200 mm</text>`:""}
   <text x="8" y="182">${T(p===1?"Repère 1 : bord gauche":p===2?"Repère 2 : bord droit":"Échelle fixée")}</text>
  </svg>`;
 }
 if(type==="timer"){
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${T("Afficheur du shot timer")}">
   <rect x="20" y="14" width="280" height="84" rx="14" fill="var(--voile)" stroke="var(--trait)"/>
   <text id="lcd" x="160" y="72" text-anchor="middle" class="lcd" style="fill:var(--vert);font-size:44px">${nb("0.00")}</text>
   <text x="160" y="116" text-anchor="middle" id="lcdEtat">${T("Prêt")}</text>
   <g id="coups"></g></svg>`;
 }
 if(type==="seriechrono"){
  return `<svg viewBox="0 0 320 170" role="img" aria-label="${T("Écran de série chronométrée : compteur de coups entendus")}">
   <rect x="90" y="6" width="140" height="158" rx="16" fill="var(--voile)" stroke="var(--trait)"/>
   <circle cx="160" cy="52" r="30" fill="none" stroke="var(--cible)" stroke-width="2"/><circle cx="160" cy="52" r="12" fill="var(--cible)"/>
   <text x="160" y="104" text-anchor="middle" class="t-fort" style="font-size:18px">3 / 5</text>
   <text x="160" y="118" text-anchor="middle">${T("coups entendus")}</text>
   <g>${[0,1,2,3,4].map(i=>`<circle cx="${124+i*18}" cy="134" r="6" fill="${i<3?"var(--vert)":"var(--trait)"}"/>`).join("")}</g>
   <rect x="110" y="146" width="100" height="12" rx="6" fill="var(--orange)"/></svg>`;
 }
 if(type==="ellipse"||type==="radar"){
  const pts=[[150,80],[168,70],[158,95],[175,88],[140,74],[182,64],[162,84],[147,92],[171,79],[190,58]];
  const imp=pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="${["var(--impact)","var(--orange)","var(--vert)"][i%3]}"/>`).join("");
  if(type==="ellipse") return `<svg viewBox="0 0 320 170" role="img" aria-label="Nuage des impacts avec l'ellipse 90 %">
   <circle cx="160" cy="80" r="72" fill="none" stroke="var(--trait)"/><circle cx="160" cy="80" r="40" fill="none" stroke="var(--trait)"/>
   <g transform="rotate(-35 164 78)"><ellipse cx="164" cy="78" rx="38" ry="18" fill="none" stroke="var(--vert)" stroke-width="2"><animate attributeName="rx" values="0;38" dur=".7s" fill="freeze"/></ellipse>
   <line x1="120" y1="78" x2="208" y2="78" stroke="var(--vert)" stroke-dasharray="4 4"/></g>${imp}
   <text x="160" y="164" text-anchor="middle">Ellipse 90 % : 62 × 28 mm, étirée haut-droite ↔ bas-gauche</text></svg>`;
  let sect="";for(let i=0;i<16;i++){const a=i*Math.PI/8;sect+=`<line x1="160" y1="80" x2="${(160+70*Math.cos(a)).toFixed(1)}" y2="${(80+70*Math.sin(a)).toFixed(1)}" stroke="var(--trait)"/>`}
  const val=[2,1,0,0,0,0,0,1,1,0,0,1,2,3,4,3];
  let poly=val.map((v,i)=>{const a=(i-0.5)*Math.PI/8+Math.PI/16,r=10+v*14;return `${(160+r*Math.cos(a)).toFixed(1)},${(80+r*Math.sin(a)).toFixed(1)}`}).join(" ");
  return `<svg viewBox="0 0 320 170" role="img" aria-label="Radar de dispersion en 16 secteurs">
   ${sect}<circle cx="160" cy="80" r="24" fill="none" stroke="var(--trait)"/><circle cx="160" cy="80" r="46" fill="none" stroke="var(--trait)"/><circle cx="160" cy="80" r="70" fill="none" stroke="var(--trait)"/>
   <polygon points="${poly}" fill="var(--vert)" fill-opacity=".25" stroke="var(--vert)" stroke-width="2"><animate attributeName="fill-opacity" values="0;.25" dur=".7s" fill="freeze"/></polygon>
   <text x="160" y="164" text-anchor="middle">Les coups partent surtout en haut à droite</text></svg>`;
 }
 if(type==="reglage"){
  return `<svg viewBox="0 0 320 170" role="img" aria-label="Réglage optique sans les coups écartés">
   <circle cx="110" cy="80" r="70" fill="none" stroke="var(--trait)"/><circle cx="110" cy="80" r="16" fill="var(--cible)"/>
   ${[[132,58],[140,62],[136,52],[146,56],[130,66]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="var(--impact)"/>`).join("")}
   <g opacity=".5"><circle cx="70" cy="120" r="4" fill="var(--discret)"/><line x1="64" y1="114" x2="76" y2="126" stroke="var(--discret)" stroke-width="2"/></g>
   <text x="215" y="58" class="t-fort">↓ 4 clics</text><text x="215" y="78" class="t-fort">← 6 clics</text>
   <text x="205" y="98">tous : ↓ 3 · ← 5</text>
   <rect x="215" y="112" width="30" height="16" rx="8" fill="var(--vert)"/><circle cx="237" cy="120" r="6" fill="var(--sur-accent)"/>
   <text x="252" y="124">sans écartés</text></svg>`;
 }
 if(type==="note"){
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${T("Carte Note de séance")}">
   <rect x="60" y="20" width="200" height="110" rx="14" fill="var(--voile)" stroke="var(--trait)"/>
   <text x="78" y="46" class="t-fort">${T("✎ Note de séance")}</text>
   <text x="78" y="72">${T("Vent de gauche, lunette +2 clics.")}</text><text x="78" y="90">${T("Bonne 2e série, fatigue à la fin.")}</text></svg>`;
 }
 if(type==="partage"||type==="pdf"){
  if(type==="pdf") return `<svg viewBox="0 0 320 160" role="img" aria-label="Pages du PDF de la séance">
   ${[0,1,2].map(i=>`<g transform="translate(${70+i*62} ${18+i*6})"><rect width="80" height="112" rx="6" fill="var(--carte)" stroke="var(--trait)"/><rect x="8" y="8" width="64" height="8" rx="3" fill="var(--vert)"/><circle cx="40" cy="52" r="22" fill="none" stroke="var(--cible)"/><circle cx="40" cy="52" r="7" fill="var(--cible)"/><rect x="8" y="84" width="50" height="6" rx="3" fill="var(--trait)"/><rect x="8" y="96" width="38" height="6" rx="3" fill="var(--trait)"/></g>`).join("")}
   <text x="160" y="154" text-anchor="middle">bilan · progression · une page par cible</text></svg>`;
  return `<svg viewBox="0 0 320 170" role="img" aria-label="Formats de partage : publication, story, carrousel">
   <g><rect x="34" y="34" width="72" height="90" rx="8" fill="#14202B"/><text x="70" y="70" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:700">186</text><text x="70" y="88" text-anchor="middle" style="fill:#C9D3DD;font-size:9px">Publication 4:5</text></g>
   <g><rect x="124" y="16" width="72" height="128" rx="8" fill="#14202B"/><text x="160" y="76" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:700">186</text><text x="160" y="94" text-anchor="middle" style="fill:#C9D3DD;font-size:9px">Story 9:16</text></g>
   <g><rect x="230" y="40" width="64" height="80" rx="8" fill="var(--voile)" stroke="var(--trait)"/><rect x="222" y="36" width="64" height="80" rx="8" fill="var(--carte)" stroke="var(--trait)"/><rect x="214" y="32" width="64" height="80" rx="8" fill="#14202B"/><text x="246" y="76" text-anchor="middle" style="fill:#C9D3DD;font-size:9px">Carrousel</text></g>
   <text x="160" y="162" text-anchor="middle">Partager ou enregistrer dans la galerie</text></svg>`;
 }
 if(type==="record"){
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${T("Records d'une arme au râtelier")}">
   <rect x="50" y="18" width="220" height="116" rx="14" fill="var(--voile)" stroke="var(--trait)"/>
   <text x="68" y="44" class="t-fort">${T("Pistolet .22 LR")}</text><text x="68" y="62">${T("1 240 coups")}</text>
   <text x="68" y="90">${T("🏆 C50 : 9,1 pts / coup")}</text><text x="68" y="112">${T("🏆 ISSF 25 m : 8,7 pts / coup")}</text></svg>`;
 }
 if(type==="purge"){
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${T("Fichiers anciens effacés automatiquement")}">
   ${[0,1,2].map(i=>`<g transform="translate(${70+i*64} 30)" opacity="${i===2?1:.45}"><rect width="50" height="64" rx="6" fill="var(--carte)" stroke="var(--trait)"/><text x="25" y="38" text-anchor="middle">${T(["PDF","photo","image"][i])}</text></g>`).join("")}
   <text x="160" y="120" text-anchor="middle">${T("plus de 7 jours : effacés · séances et bilans gardés")}</text></svg>`;
 }
 if(type==="montre"){
  const R=2*Math.PI*58;
  const ecran=p===1?`<image href="" /><text x="160" y="78" text-anchor="middle" class="t-fort" style="font-size:15px">TARAN+</text><text x="160" y="96" text-anchor="middle">${T("Prêt")}</text><rect x="122" y="106" width="76" height="22" rx="11" fill="var(--vert)"/><text x="160" y="121" text-anchor="middle" style="fill:var(--sur-accent);font-weight:700">${T("Départ")}</text>`
   :p===3?`<text x="160" y="92" text-anchor="middle" class="t-fort" style="font-size:22px">${T("Tirez !")}</text><text x="160" y="112" text-anchor="middle">bzz · bzz</text>`
   :p===4?`<text x="160" y="70" text-anchor="middle" class="t-fort">${T("5 coups")}</text><text x="160" y="88" text-anchor="middle">${T("meilleur écart 0,31 s")}</text><text x="160" y="103" text-anchor="middle">${T("réaction 0,82 s")}</text><rect x="114" y="110" width="92" height="22" rx="11" fill="var(--vert)"/><text x="160" y="125" text-anchor="middle" style="fill:var(--sur-accent);font-weight:700">${T("Recommencer")}</text>`
   :p===5?`<text x="160" y="60" text-anchor="middle" class="t-fort">${T("Mes stages")}</text><rect x="104" y="70" width="112" height="40" rx="20" fill="var(--trait)"/><text x="160" y="88" text-anchor="middle" class="t-fort">${T("Club maison")}</text><text x="160" y="102" text-anchor="middle">${T("3 stages")}</text>`
   :`<text x="160" y="70" text-anchor="middle">${T("coup")}</text><text x="160" y="98" text-anchor="middle" class="t-fort" style="font-size:28px">3</text><text x="160" y="118" text-anchor="middle">${T("écart 0,42 s")}</text>`;
  const anneau=p===2?`<circle cx="160" cy="88" r="58" fill="none" stroke="var(--vert)" stroke-width="6" stroke-linecap="round" transform="rotate(-90 160 88)" stroke-dasharray="${R*0.6} ${R}"><animate attributeName="stroke-dasharray" from="0 ${R}" to="${R*0.6} ${R}" dur=".8s"/></circle>`:"";
  return `<svg viewBox="0 0 320 176" role="img" aria-label="${T("Écran de TARAN+ sur la montre")}">
   <rect x="138" y="4" width="44" height="22" rx="6" fill="var(--trait)"/><rect x="138" y="150" width="44" height="22" rx="6" fill="var(--trait)"/>
   <circle cx="160" cy="88" r="70" fill="var(--cible)"/><circle cx="160" cy="88" r="64" fill="var(--carte)"/>${anneau}${ecran.replace('<image href="" />','')}</svg>`;
 }
 if(type==="montrereglage"){
  return `<svg viewBox="0 0 320 160" role="img" aria-label="Réglages, Montre connectée">
   <rect x="40" y="10" width="240" height="140" rx="14" fill="var(--voile)" stroke="var(--trait)"/>
   <text x="58" y="36" class="t-fort">⌚ Montre connectée</text>
   <text x="58" y="62">Confirmer mes tirs avec la montre</text><rect x="232" y="24" width="30" height="16" rx="8" fill="var(--vert)"/><circle cx="254" cy="32" r="6" fill="var(--sur-accent)"/>
   <text x="58" y="86">Montre : Galaxy Watch5 ✓</text>
   <rect x="58" y="98" width="118" height="22" rx="11" fill="var(--orange)"/><text x="117" y="113" text-anchor="middle" style="fill:#fff;font-weight:700">Tester la montre</text>
   <text x="58" y="140">Choc reçu ✓</text></svg>`;
 }
 if(type==="pastille"){
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${T("Pastilles d'état de la montre")}">
   ${[["⌚ Montre OK","var(--vert)"],["⌚ Absente","var(--discret)"],["⌚ Ignorée","var(--orange)"]].map(([t,c],i)=>`<rect x="${20+i*100}" y="56" width="88" height="28" rx="14" fill="none" stroke="${c}" stroke-width="2"/><text x="${64+i*100}" y="74" text-anchor="middle" style="fill:${c};font-weight:700">${T(t)}</text>`).join("")}
   <text x="160" y="118" text-anchor="middle">${T("en haut à droite des écrans de tir")}</text></svg>`;
 }
 if(type.startsWith("img:")){return `<div style="display:flex;justify-content:center"><img src="${image(type.slice(4),france)}" alt="${u().capture}" style="width:100%;max-width:270px;border-radius:22px;border:6px solid var(--cible);background:var(--cible);display:block"></div>`;}
 if(type==="cadre"){
  return `<svg viewBox="0 0 320 170" role="img" aria-label="Cadre autour de la cible">
   <rect x="90" y="12" width="140" height="146" rx="14" fill="none" stroke="var(--vert)" stroke-width="3" stroke-dasharray="14 8"><animate attributeName="stroke-dashoffset" from="0" to="44" dur="1.6s" repeatCount="indefinite"/></rect>
   <circle cx="160" cy="85" r="52" fill="none" stroke="var(--cible)" stroke-width="2"/><circle cx="160" cy="85" r="16" fill="var(--cible)"/></svg>`;
 }
 if(type==="impacts"){
  return `<svg viewBox="0 0 320 170" role="img" aria-label="Impacts détectés">
   <circle cx="160" cy="85" r="64" fill="none" stroke="var(--cible)" stroke-width="2"/><circle cx="160" cy="85" r="20" fill="var(--cible)"/>
   ${[[148,70],[172,78],[158,96],[181,92],[140,88]].map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="5" fill="var(--impact)"><animate attributeName="opacity" values="0;1" dur=".3s" begin="${i*.5}s" fill="freeze"/></circle></g>`).join("")}</svg>`;
 }
 if(type==="courbe"){
  return `<svg viewBox="0 0 320 130" role="img" aria-label="Courbe de progression">
   <g stroke="var(--trait)"><line x1="20" y1="20" x2="310" y2="20"/><line x1="20" y1="60" x2="310" y2="60"/><line x1="20" y1="100" x2="310" y2="100"/></g>
   <polyline fill="none" stroke="var(--vert)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="30,90 80,76 130,82 180,58 230,50 300,30" stroke-dasharray="400"><animate attributeName="stroke-dashoffset" from="400" to="0" dur="1.2s" fill="freeze"/></polyline>
   <circle cx="300" cy="30" r="5" fill="var(--vert)"/></svg>`;
 }
 return `<svg viewBox="0 0 320 150" role="img" aria-label="Exemple d'écran">
  <rect x="100" y="8" width="120" height="134" rx="16" fill="var(--voile)" stroke="var(--trait)"/>
  <rect x="112" y="24" width="96" height="14" rx="7" fill="var(--trait)"/><rect x="112" y="46" width="96" height="14" rx="7" fill="var(--trait)"/><rect x="112" y="68" width="60" height="14" rx="7" fill="var(--vert)"/>
  <text x="160" y="118" text-anchor="middle">capture de l'appli (à venir)</text></svg>`;
}

function pageDiy(){
 app.innerHTML=`<a class="retour" href="#/">← ${u().som}</a><h1>${T("🏁 DIY Five to Go")}</h1><p class="chapo">${T("Bonus : un mini parcours de 4 cibles décroissantes et d'une stop plate, à tracer sur la clôture et au sol d'une salle. Réglez la distance, regardez le plan et les repères du parcours officiel, puis la vue depuis le carré du tireur.")}</p>
 <div class="scene">
   <div class="onglets" role="group" aria-label="${T("Choix de la vue")}">
     <button id="bPlan" aria-pressed="true">${T("Vue de dessus")}</button>
     <button id="bTireur" aria-pressed="false">${T("Vue du tireur")}</button>
   </div>
   <div id="vue"></div>
   <div class="commande">
     <label for="dist">${T("Distance du tireur à la clôture")}</label><output id="oDist"></output>
     <input id="dist" type="range" min="5" max="10" step="0.1" value="7.5">
     <label for="lat">${T("Position du tireur (0 = au centre du plan)")}</label><output id="oLat"></output>
     <input id="lat" type="range" min="-1" max="1" step="0.05" value="0">
     <label for="auto" style="display:flex;gap:8px;align-items:center;grid-column:1/-1;margin:2px 0 4px"><input id="auto" type="checkbox" checked style="accent-color:var(--vert);width:18px;height:18px"> ${T("Adapter automatiquement les cibles au parcours officiel")}</label>
     <label for="off" style="display:flex;gap:8px;align-items:center;grid-column:1/-1;margin:2px 0 8px"><input id="off" type="checkbox" checked style="accent-color:var(--vert);width:18px;height:18px"> ${T("Afficher les repères du parcours officiel")}</label>
     <label for="haut">${T("Hauteur du haut des cibles")}</label><output id="oHaut"></output>
     <input id="haut" type="range" min="100" max="200" step="1" value="152">
   </div>
   <p class="legende" id="leg"></p>
   <div class="nav"><button class="btn" id="raz">${T("Remettre à 7,5 m")}</button><button class="btn pri" id="sim">${T("Simuler une série")}</button></div>
 </div>
 <h2 style="margin-top:22px">${T("Les cotes à tracer")}</h2>
 <p class="chapo" style="margin-bottom:6px">${T("Modifiez le <b>diamètre</b> ou le <b>décalage</b> d'une cible : le plan, la vue du tireur et les autres colonnes se recalculent. Le centre se déduit du haut des cibles (152 cm par défaut). Les décalages se mesurent depuis l'axe du tireur.")}</p>
 <div class="tableau"><table>
  <thead><tr><th>${T("Cible")}</th><th>${T("Diamètre")}</th><th>${T("Décalage")}</th><th>${T("Centre")}</th><th>${T("Distance de visée")}</th><th>${T("Taille apparente")}</th></tr></thead>
  <tbody id="tb"></tbody></table></div>
 
 <h2 style="margin-top:22px">${T("Repères du parcours officiel")}</h2>
 <p class="chapo" style="margin-bottom:6px">${T("Sur le parcours officiel, la distance de tir et le décalage latéral se mesurent depuis le centre du carré du tireur, sur son axe. Les cibles sont toutes des gongs, à des distances différentes : la version en salle les remplace par des cibles de plus en plus petites, toutes sur la clôture, pour garder la même taille apparente.")}</p>
 <div class="tableau"><table>
  <thead><tr><th>${T("Cible")}</th><th>${T("Gong")}</th><th>${T("Distance de tir")}</th><th>${T("Décalage")}</th><th>${T("Visée")}</th><th>${T("Taille apparente")}</th><th>${T("Version en salle")}</th></tr></thead>
  <tbody id="tbo"></tbody></table></div>
 <h2 style="margin-top:22px">${T("Tracer le parcours, pas à pas")}</h2>
 <ol class="etapes-trace">
  <li><b>${T("Marquer le carré du tireur")}</b>${T("Un carré de 91 × 91 cm. Son centre est l'axe de référence.")}</li>
  <li><b>${T("Tendre la ligne de la clôture")}</b>${T("À {0} du centre du carré, parallèle au fond de la salle.",'<span id="t-dist"></span>')}</li>
  <li><b>${T("Repérer les décalages")}</b><span id="liste-dec"></span></li>
  <li><b>${T("Fixer les cibles")}</b>${T("Le haut de chaque cible à {0} : le centre se déduit du diamètre (tableau ci-dessus).",'<span id="t-haut"></span>')}</li>
 </ol>
 <div class="encart" id="largeur"></div>
 `;

const DEF=[{n:"1",d:20.8,x:-2.56},{n:"2",d:17.4,x:-0.71},{n:"3",d:13.9,x:0.57},{n:"4",d:11.6,x:1.42},{n:"Stop plate",d:35.7,x:6.11,stop:true}];
const CIBLES=DEF.map(c=>({...c}));
const OFFI=[{n:"1",d:25.4,D:9.14,x:-3.12,yd:"10 yards"},{n:"2",d:25.4,D:10.97,x:-1.04,yd:"12 yards"},{n:"3",d:25.4,D:13.72,x:1.04,yd:"15 yards"},{n:"4",d:25.4,D:16.46,x:3.12,yd:"18 yards"},{n:"Stop plate",d:30.5,D:6.40,x:5.21,yd:"7 yards",stop:true}];
OFFI.forEach(o=>{o.f=o.D;o.vis=Math.hypot(o.D,o.x);o.mrad=2*Math.atan(o.d/200/o.vis)*1000});
const $=id=>document.getElementById(id);
const fr=(v,n=2)=>nb(v.toFixed(n));
const sg=v=>(v>0?"+":v<0?"−":"")+fr(Math.abs(v));
let vue="plan",courant=-1,HAUT=152;
const centre=c=>HAUT-c.d/2;
const bornes=lat=>{const xs=CIBLES.map(c=>c.x);if($("off").checked)OFFI.forEach(o=>xs.push(o.x));return [Math.min(...xs,lat)-0.9,Math.max(...xs,lat)+0.9]};
const minmax=()=>{const xs=CIBLES.map(c=>c.x);return [Math.min(...xs),Math.max(...xs)]};

function plan(dist,lat){
 const off=$("off").checked,[X0,X1]=bornes(lat),[mn,mx]=minmax();
 const fmax=Math.max(dist,...(off?OFFI.map(o=>o.f):[0]));
 const S=Math.min(80,820/(fmax+1.6)),W=(X1-X0)*S,ybase=(fmax+0.9)*S+50,H=ybase+0.9*S/2+34,px=x=>(x-X0)*S,py=f=>ybase-f*S;
 const yf=py(dist);
 let s=`<svg class="diy" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("Plan vu de dessus : clôture avec les cibles, carré du tireur et repères du parcours officiel")}">`;
 s+=`<line x1="${px(0)}" y1="${py(fmax+0.6)}" x2="${px(0)}" y2="${ybase}" stroke="var(--trait)" stroke-dasharray="2 5"/><text x="${px(0)+6}" y="${py(fmax+0.6)+10}">${T("Axe du tireur")}</text>`;
 s+=`<rect x="${px(mn)-30}" y="${yf-7}" width="${(mx-mn)*S+60}" height="14" rx="4" fill="var(--mur)"/>`;
 s+=`<text x="${px(mn)-30}" y="${yf-34}" class="t-fort">${T("Clôture (version en salle)")}</text>`;
 const cy=ybase,sx=px(lat),c91=0.91*S;
 if(off){
  OFFI.forEach(o=>{
   const x=px(o.x),y=py(o.f),r=Math.max(5,o.d/200*S);
   s+=`<line x1="${px(0)}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--orange)" stroke-width="1" stroke-dasharray="2 4" opacity=".8"/>`;
   s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="4 3"/>`;
   s+=`<text x="${x}" y="${y-r-6}" text-anchor="middle" style="fill:var(--orange);font-weight:600">${o.stop?"Stop":o.n} · ${fr(o.D)} m</text>`;
   s+=`<text x="${x}" y="${y+r+15}" text-anchor="middle" style="fill:var(--orange)">${sg(o.x)}</text>`;
  });
 }
 CIBLES.forEach((c,i)=>{
  const x=px(c.x),on=i===courant,r=Math.max(5,c.d/200*S);
  s+=`<line x1="${x}" y1="${yf}" x2="${sx}" y2="${cy}" stroke="${on?"var(--vert)":"var(--discret)"}" stroke-width="${on?2.5:1}" stroke-dasharray="${on?"0":"4 5"}" opacity="${on?1:.7}"/>`;
  s+=`<circle cx="${x}" cy="${yf}" r="${r}" fill="${c.stop?"var(--orange)":"var(--impact)"}" stroke="${on?"var(--texte)":"none"}" stroke-width="2.5"/>`;
  s+=`<text x="${x}" y="${yf+r+16}" text-anchor="middle" class="t-fort">${c.stop?"Stop":c.n} ${sg(c.x)}</text>`;
 });
 s+=`<rect x="${sx-c91/2}" y="${cy-c91/2}" width="${c91}" height="${c91}" rx="6" fill="var(--vert)" opacity=".9"/>`;
 s+=`<text x="${sx}" y="${cy+5}" text-anchor="middle" style="fill:var(--sur-accent);font-weight:700">${T("Tireur")}</text>`;
 s+=`<line x1="12" y1="${yf}" x2="12" y2="${cy}" stroke="var(--discret)"/><text x="20" y="${(yf+cy)/2}" class="t-fort">${fr(dist,1)} m</text>`;
 return s+"</svg>";
}
function tireur(dist,lat){
 const [X0,X1]=bornes(lat),[mn,mx]=minmax(),S=100,W=(X1-X0)*S,sol=300,H=sol+30,px=x=>(x-X0)*S,py=cm=>sol-cm*S/100;
 let s=`<svg class="diy" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("Vue depuis le tireur : cibles sur la clôture de 2 mètres")}">`;
 s+=`<rect x="${px(mn)-40}" y="${py(200)}" width="${(mx-mn)*S+80}" height="${200*S/100}" rx="4" fill="var(--voile)" stroke="var(--mur)"/>`;
 s+=`<text x="${px(mn)-34}" y="${py(200)-6}">${T("Clôture, h. 2 m")}</text>`;
 s+=`<line x1="0" y1="${sol}" x2="${W}" y2="${sol}" stroke="var(--discret)"/>`;
 s+=`<line x1="${px(mn)-40}" y1="${py(HAUT)}" x2="${px(mx)+60}" y2="${py(HAUT)}" stroke="var(--orange)" stroke-dasharray="5 5"/><text x="${px(mx)+50}" y="${py(HAUT)-6}" text-anchor="end" style="fill:var(--orange)">${T("Haut des cibles : {0} cm",HAUT)}</text>`;
 if($("off").checked)OFFI.forEach(o=>{const x=px(o.x);
  s+=`<line x1="${x}" y1="${py(0)}" x2="${x}" y2="${py(200)}" stroke="var(--orange)" stroke-dasharray="3 5"/>`;
  s+=`<text x="${x}" y="${py(200)-24}" text-anchor="middle" style="fill:var(--orange);font-weight:600">${o.stop?"Stop":o.n} ${sg(o.x)}</text>`});
 CIBLES.forEach((c,i)=>{
  const on=i===courant,x=px(c.x),r=c.d/2*S/100;
  s+=`<circle cx="${x}" cy="${py(centre(c))}" r="${r}" fill="${c.stop?"var(--orange)":"var(--impact)"}" stroke="${on?"var(--texte)":"none"}" stroke-width="3"/>`;
  s+=`<text x="${x}" y="${py(centre(c))+4}" text-anchor="middle" style="fill:#fff;font-weight:700">${c.stop?"":c.n}</text>`;
  s+=`<text x="${x}" y="${py(centre(c))+r+16}" text-anchor="middle">${fr(c.d,1)} cm</text>`;
 });
 s+=`<line x1="${px(lat)}" y1="${sol}" x2="${px(lat)}" y2="${sol+22}" stroke="var(--vert)" stroke-width="3"/><text x="${px(lat)}" y="${sol+22}" text-anchor="middle" style="fill:var(--vert);font-weight:700">${T("Tireur")}</text>`;
 return s+"</svg>";
}
/* Même angle et même taille apparente que le parcours officiel : tout est multiplié par (distance du tireur / distance officielle de la cible). */
function echelleOfficielle(dist){
 CIBLES.forEach((c,i)=>{const o=OFFI[i],k=dist/o.D;c.x=Math.round(o.x*k*100)/100;c.d=Math.round(o.d*k*10)/10;
  const di=$("d"+i),xi=$("x"+i);if(di)di.value=c.d;if(xi)xi.value=c.x});
}
/* Le tableau est construit une fois : les champs restent actifs pendant la saisie, seules les colonnes calculées se mettent à jour. */
function construireTableau(){
 $("tb").innerHTML=CIBLES.map((c,i)=>`<tr class="${c.stop?"stop":""}"><td>${c.n}</td>
  <td><input type="number" id="d${i}" min="3" max="80" step="0.1" value="${c.d}" aria-label="${T("Diamètre de la cible {0} en cm",c.n)}"><span class="u">cm</span></td>
  <td><input type="number" id="x${i}" min="-6" max="9" step="0.01" value="${c.x}" aria-label="${T("Décalage de la cible {0} en m, négatif à gauche",c.n)}"><span class="u">m</span></td>
  <td class="cote" id="c${i}"></td><td class="cote" id="v${i}"></td><td class="cote" id="a${i}"></td></tr>`).join("");
 CIBLES.forEach((c,i)=>{
  $("d"+i).oninput=e=>{const v=parseFloat(e.target.value.replace(",","."));if(v>0){c.d=v;$("auto").checked=false;rendre()}};
  $("x"+i).oninput=e=>{const v=parseFloat(e.target.value.replace(",","."));if(!isNaN(v)){c.x=v;$("auto").checked=false;rendre()}};
 });
}
function calculs(dist,lat){
 CIBLES.forEach((c,i)=>{
  const vis=Math.hypot(dist,c.x-lat),mrad=2*Math.atan(c.d/200/vis)*1000;
  $("c"+i).textContent=fr(centre(c),1)+" cm";$("v"+i).textContent=fr(vis)+" m";$("a"+i).textContent=fr(mrad,1)+" mrad ("+fr(mrad*3.4377,0)+" MOA)";
 });
 $("tbo").innerHTML=OFFI.map((o,i)=>{const c=CIBLES[i],vis=Math.hypot(dist,c.x-lat),m=2*Math.atan(c.d/200/vis)*1000,e=(m/o.mrad-1)*100;
  return `<tr class="${o.stop?"stop":""}"><td>${o.n}</td><td>${fr(o.d,1)} cm</td><td>${fr(o.D)} m (${o.yd})</td><td>${fr(Math.abs(o.x))} m ${T(o.x<0?"à gauche":"à droite")}</td><td>${fr(o.vis)} m</td><td>${fr(o.mrad,1)} mrad</td><td>${fr(m,1)} mrad (${e>0?"+":e<0?"−":""}${fr(Math.abs(e),0)}${T(" %")})</td></tr>`}).join("");
 const [mn,mx]=minmax();
 $("largeur").textContent=T("Le plan fait {0} m de large entre la première cible et la stop plate. Vérifiez la place disponible avant de tracer.",fr(mx-mn));
 $("liste-dec").textContent=CIBLES.map(c=>T(c.stop?"stop plate : {1} m {2}":"cible {0} : {1} m {2}",c.n,fr(Math.abs(c.x)),T(c.x<0?"à gauche":"à droite"))).join(", ")+".";
 $("t-dist").textContent=fr(dist,1)+" m";$("t-haut").textContent=HAUT+" cm";
}
function rendre(){
 const dist=+$("dist").value,lat=+$("lat").value;HAUT=+$("haut").value;if($("auto").checked)echelleOfficielle(dist);
 $("oDist").textContent=fr(dist,1)+" m";$("oLat").textContent=sg(lat)+" m";$("oHaut").textContent=HAUT+" cm";
 $("vue").innerHTML=vue==="plan"?plan(dist,lat):tireur(dist,lat);
 calculs(dist,lat);
 $("leg").textContent=courant<0?T("En orange : le parcours officiel, mesuré depuis l'axe du tireur. En couleur pleine : votre version en salle, qui suit l'officiel quand vous changez la distance."):
  (courant<CIBLES.length-1?T("Cible {0} : visée à {1} m, {2} cm de diamètre.",CIBLES[courant].n,fr(Math.hypot(dist,CIBLES[courant].x-lat)),fr(CIBLES[courant].d,1)):T("Stop plate : la série est terminée, le chrono s'arrête."));
}
function bascule(v){vue=v;$("bPlan").setAttribute("aria-pressed",v==="plan");$("bTireur").setAttribute("aria-pressed",v==="tireur");rendre()}
$("bPlan").onclick=()=>bascule("plan");$("bTireur").onclick=()=>bascule("tireur");
$("off").onchange=rendre;$("auto").onchange=rendre;$("dist").oninput=rendre;$("lat").oninput=rendre;$("haut").oninput=rendre;
$("raz").onclick=()=>{$("dist").value=7.5;$("lat").value=0;$("haut").value=152;$("auto").checked=true;courant=-1;DEF.forEach((c,i)=>{CIBLES[i].d=c.d;CIBLES[i].x=c.x});construireTableau();rendre()};
$("sim").onclick=()=>{clearInterval(timerHandle);courant=-1;let i=0;timerHandle=setInterval(()=>{courant=i;rendre();i++;if(i>=CIBLES.length)clearInterval(timerHandle)},900)};
construireTableau();rendre();
}

/* ---------- Langues ----------
 Le français est dans ce fichier. Chaque autre langue a son fichier lang/xx.js, chargé seulement si on la choisit, et son adresse /xx/ (pages créées par outils/pages.mjs) :
 ui (boutons), pages (même nombre d'étapes que PAGES), textes (dessins et page DIY, clé = texte français), images (captures présentes dans img/xx/).
 Un texte ou une image qui manque s'affiche en anglais, puis en français. */
const LANGUES=[["fr","🇫🇷","Français"],["en","🇬🇧","English"],["de","🇩🇪","Deutsch"],["es","🇪🇸","Español"],["it","🇮🇹","Italiano"],["pt","🇵🇹","Português"],["nl","🇳🇱","Nederlands"],["pl","🇵🇱","Polski"],["cs","🇨🇿","Čeština"],["sv","🇸🇪","Svenska"],["nb","🇳🇴","Norsk"],["da","🇩🇰","Dansk"],["fi","🇫🇮","Suomi"]];
/* Adresse du dossier du guide : les pages /xx/ sont un niveau plus bas. */
const RACINE=new URL(document.documentElement.dataset.racine||"./",location.href.split(/[?#]/)[0]).href;
const adresse=l=>l==="fr"?"":l+"/";
const TRADUITES=["en","de","es","it","pt","nl","pl","cs","sv","nb","da","fi"]; // à compléter quand un fichier lang/xx.js est ajouté
const UI={titreDoc:"Guide TARAN+ : application Android de tir sportif",guide:"le guide",titre:"Tout savoir sur TARAN+",intro:"Choisissez une rubrique, comme dans le sommaire de l'appli. Chaque page explique pas à pas, avec une animation.",vue:"Vue d'ensemble de l'appli sur une seule image : {0}.",dia:"diagramme fonctionnel",som:"Sommaire",prec:"Précédent",suiv:"Suivant",rec:"Recommencer",etape:"Étape",version:"version de l'appli : 1.2",choix:"Choisir la langue",calib:"Voir le calibrage en détail →",capture:"Capture de l'appli",decimale:","};
const TRAD={};
let LG="fr";
/* Langues à essayer, dans l'ordre, avant le français. */
const secours=()=>LG==="fr"?[]:[LG,"en"].filter((l,i,t)=>TRAD[l]&&t.indexOf(l)===i);
const remplir=(s,a)=>s.replace(/\{(\d)\}/g,(_,i)=>a[i]);
function T(s,...a){for(const l of secours()){const v=TRAD[l].textes[s];if(v!==undefined)return remplir(v,a)}return remplir(s,a)}
const u=()=>Object.assign({},UI,...secours().reverse().map(l=>TRAD[l].ui));
const nb=s=>s.replace(".",u().decimale);
function contenu(k){
 const f=PAGES[k],d={...f,etapes:f.etapes.map(e=>({...e}))};
 secours().reverse().forEach(l=>{const p=TRAD[l].pages[k];if(!p)return;const {etapes,...reste}=p;Object.assign(d,reste);(etapes||[]).forEach((e,i)=>Object.assign(d.etapes[i],e))});
 return d;
}
/* Étapes « France » : captures en français, comme les documents qu'elles montrent. */
function image(n,france){if(!france)for(const l of secours())if(TRAD[l].images.includes(n))return `${RACINE}img/${l}/${n}.jpg`;return `${RACINE}img/${n}.jpg`}
function charger(l){
 return l==="fr"||TRAD[l]||!TRADUITES.includes(l)?Promise.resolve():new Promise(fin=>{const s=document.createElement("script");s.src=`${RACINE}lang/${l}.js`;s.onload=s.onerror=fin;document.head.append(s)});
}
/* ?lang=xx (ouverture depuis l'appli), sinon la langue de l'adresse /xx/, sinon le dernier choix, sinon la langue du téléphone, sinon l'anglais.
 Les moteurs de recherche n'ont pas de langue à eux : l'adresse principale leur montre la page française qu'elle annonce. */
function langueDepart(){
 const connue=l=>{l=(l||"").slice(0,2).toLowerCase();if(l==="no"||l==="nn")l="nb";return LANGUES.some(x=>x[0]===l)?l:null};
 let garde=null;try{garde=localStorage.getItem("guide-langue")}catch(e){}
 return [new URLSearchParams(location.search).get("lang"),document.documentElement.dataset.langue,/bot|crawl|spider/i.test(navigator.userAgent)?"fr":null,garde,...(navigator.languages||[navigator.language])].map(connue).find(Boolean)||"en";
}
const lgBtn=document.getElementById("lgBtn"),lgMenu=document.getElementById("lgMenu");
function fermerMenu(){lgMenu.hidden=true;lgBtn.setAttribute("aria-expanded","false")}
let demande=0;
async function choisirLangue(l){
 const n=++demande;await Promise.all([charger(l),l==="fr"?null:charger("en")]);if(n!==demande)return;
 LG=l;const t=u(),[c,d,nom]=LANGUES.find(x=>x[0]===l);
 document.documentElement.lang=TRAD[c]||c==="fr"?c:TRAD.en?"en":"fr";document.title=t.titreDoc;
 document.getElementById("lgDrap").textContent=d;document.getElementById("lgNom").textContent=nom;
 document.getElementById("sousLogo").textContent=t.guide;lgBtn.title=t.choix;
 document.getElementById("pied").innerHTML=`${t.pied||"Guide TARAN+"} · ${t.version} · <a href="#/" style="color:inherit">${t.som}</a>`;
 lgMenu.innerHTML=LANGUES.map(([c,d,n])=>`<button role="menuitemradio" aria-checked="${c===LG}" data-l="${c}" lang="${c}"><span>${d}</span><span>${n}</span></button>`).join("");
 lgMenu.querySelectorAll("button").forEach(b=>b.onclick=()=>{fermerMenu();lgBtn.focus();try{localStorage.setItem("guide-langue",b.dataset.l)}catch(e){}try{history.replaceState(null,"",RACINE+adresse(b.dataset.l)+location.hash)}catch(e){}choisirLangue(b.dataset.l)});
 route();
}
lgBtn.onclick=()=>{const o=lgMenu.hidden;lgMenu.hidden=!o;lgBtn.setAttribute("aria-expanded",o);if(o)lgMenu.querySelector('[aria-checked="true"]').focus()};
document.addEventListener("click",e=>{if(!e.target.closest(".langue"))fermerMenu()});
document.addEventListener("keydown",e=>{
 if(lgMenu.hidden)return;
 if(e.key==="Escape"){fermerMenu();lgBtn.focus()}
 const pas={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2}[e.key];
 if(pas){e.preventDefault();const b=[...lgMenu.children],i=b.indexOf(document.activeElement);b[Math.max(0,Math.min(b.length-1,i+pas))].focus()}
});

/* ---------- Rendu ---------- */
const app=document.getElementById("app");
let timerHandle=null;
function accueil(){
 const t=u(),nom=LANGUES.find(l=>l[0]===LG)[2];
 app.innerHTML=`${LG!=="fr"&&!TRAD[LG]&&TRAD.en?`<p class="bandeau">${t.absente.replace("{0}",nom)}</p>`:""}<h1>${t.titre}</h1><p class="chapo">${t.intro}</p>
 <a class="demarrer" href="#/demarrage"><span class="ico">🚀</span><span><b>${T("Démarrage rapide")}</b><small>${T("Votre premier tir analysé en 5 étapes, environ 3 minutes")}</small></span><span class="fl" aria-hidden="true">→</span></a>
 <a class="demarrer sec" href="#/apercu"><span class="ico">🗺️</span><span><b>${T("TARAN+ en un coup d'œil")}</b><small>${T("Le parcours d'un tireur dans l'appli, en 4 étapes, avec le gratuit et le Pro")}</small></span><span class="fl" aria-hidden="true">→</span></a>
 <div class="grille">${ORDRE.map(k=>{const d=contenu(k);return `<a class="tuile" href="#/${k}"><span class="ico">${d.ico}</span><b>${d.nom}</b><small>${d.court}</small></a>`}).join("")}</div>
 <p class="chapo" style="margin-top:20px">${t.vue.replace("{0}",`<a href="${RACINE}doc/${LG==="fr"?"diagramme-fonctionnel":"functional-diagram"}.html" target="_blank" rel="noopener" style="color:var(--vert)">${t.dia}</a>`)}</p>`;
}
function page(k,france){
 if(k==="demarrage") return pageDemarrage();
 if(k==="apercu") return pageApercu();
 if(!PAGES[k]) return accueil();
 if(PAGES[k].custom) return pageDiy();
 const t=u(),d=contenu(k),nFr=!secours().length?0:d.etapes.filter(e=>e.fr).length;
 if(nFr&&!france) d.etapes=d.etapes.filter(e=>!e.fr);
 let i=0;
 app.innerHTML=`<a class="retour" href="#/">← ${t.som}</a><h1>${d.ico} ${d.nom}</h1><p class="chapo">${d.chapo}</p>
 <div class="scene"><div id="sc"></div><div class="etapes" id="pts"></div><h2 id="et" style="margin-top:10px"></h2><p class="legende" id="ex" style="font-size:15px;color:var(--texte);margin:0 0 4px"></p>
 <div class="nav"><button class="btn" id="pr">${t.prec}</button><button class="btn pri" id="su">${t.suiv}</button></div></div>
 ${d.etapes.some(e=>e.lien)?`<p><a class="retour" href="#/calibrage">${t.calib}</a></p>`:""}
 ${nFr?`<button class="lien" id="frEt" aria-expanded="${!!france}">${(france?t.masquerFr:t.voirFr).replace("{0}",nFr)}</button>`:""}
 ${d.note?`<div class="encart">${d.note}</div>`:""}`;
 const $=id=>document.getElementById(id);
 function montrer(){
  clearInterval(timerHandle);
  const e=d.etapes[i];
  $("sc").innerHTML=scene(e.s,e.p,e.fr);
  $("pts").innerHTML=d.etapes.map((_,j)=>`<button class="${j===i?"on":""}" aria-label="${t.etape} ${j+1}" data-j="${j}"></button>`).join("");
  $("et").textContent=(i+1)+". "+e.t; $("ex").textContent=e.x;
  $("pr").disabled=i===0; $("su").textContent=i===d.etapes.length-1?t.rec:t.suiv;
  $("pts").querySelectorAll("button").forEach(b=>b.onclick=()=>{i=+b.dataset.j;montrer()});
  if(e.s==="timer") lancerTimer(i);
 }
 if($("frEt"))$("frEt").onclick=()=>page(k,!france);
 $("pr").onclick=()=>{if(i>0){i--;montrer()}};
 $("su").onclick=()=>{i=(i+1)%d.etapes.length;montrer()};
 montrer();
}
function pageDemarrage(){
 const img=n=>`<img src="${image(n)}" alt="${u().capture}" loading="lazy">`;
 const plus=(k,txt)=>`<a class="plus" href="#/${k}">${txt} →</a>`;
 const etapes=[
  ["pays",T("Choisir votre pays et votre langue"),`<p>${T("Réglages › Pays. Le pays donne les bonnes cibles et les bonnes règles ; la langue suit celle du téléphone.")}</p>${plus("reglages",T("Détails : Réglages"))}`],
  ["ratelier",T("Ajouter votre arme"),`<p>${T("Râtelier › bouton +. Un nom et un calibre suffisent : le calibre règle la détection des impacts.")}</p>${plus("ratelier",T("Détails : Râtelier"))}`],
  ["accueil",T("Choisir votre mode d'analyse"),`<p>${T("Deux chemins, selon votre situation :")}</p><div class="choix"><a href="#/live"><b>🎯 ${T("En direct")}</b><small>${T("Le téléphone compte les coups pendant que vous tirez (C50 Live)")}</small></a><a href="#/analyse"><b>🔍 ${T("Photo déjà tirée")}</b><small>${T("Photographiez la cible après la série (Analyse de cible)")}</small></a></div>`],
  ["detect",T("Vérifier les impacts"),`<p>${T("Les impacts détectés sont cerclés. Touchez-en un pour le retirer, une zone vide pour en ajouter. Les moins sûrs sont en rouge.")}</p>${plus("analyse",T("Détails : Analyse de cible"))}`],
  ["score",T("Lire le score et garder la séance"),`<p>${T("Votre score, votre groupement et vos statistiques sont enregistrés automatiquement dans l'Historique.")}</p>${plus("historique",T("Détails : Historique"))}`]];
 const suite=["live","analyse","timer","ratelier","historique","profil"].map(k=>{const d=contenu(k);return `<a class="tuile" href="#/${k}"><span class="ico">${d.ico}</span><b>${d.nom}</b><small>${d.court}</small></a>`}).join("");
 app.innerHTML=`<a class="retour" href="#/">← ${u().som}</a><h1>🚀 ${T("Démarrage rapide")} <span class="duree">${T("≈ 3 min")}</span></h1><p class="chapo">${T("De l'installation à votre premier score. Chaque étape renvoie vers la page détaillée si vous voulez aller plus loin.")}</p>
 <ol class="qs">${etapes.map(([n,t,h],i)=>`<li>${img(n)}<div><h2><span class="n">${i+1}</span>${t}</h2>${h}</div></li>`).join("")}</ol>
 <div class="encart">${T("Pas de cible sous la main ? Essayez le <b>Shot timer</b> : il fonctionne sans photo, juste avec le micro.")}</div>
 <div class="suite"><h2>${T("Et ensuite")}</h2><div class="grille">${suite}</div></div>`;
}
function pageApercu(){
 const G=`<span class="badge b-g">${T("Gratuit")}</span>`,L=x=>`<span class="badge b-l">${T(x)}</span>`,P='<span class="badge b-p">🔒 Pro</span>';
 const pg=(k,b,pro)=>{const d=contenu(k);return {k,ico:d.ico,nom:d.nom,sub:d.court,b,pro}};
 const lib=(k,ico,nom,sub,b,pro)=>({k,ico,nom:T(nom),sub:T(sub),b,pro});
 const E=[
  ["1",T("Je prépare"),T("Une seule fois"),[pg("profil",G),pg("ratelier",L("1 arme en gratuit")),pg("reglages",G)]],
  ["2",T("Je tire"),T("Au stand, avec le téléphone"),[pg("live",L("1 session/jour")),pg("timer",L("limité par jour")),pg("tar",L("1 match/jour")),pg("drills",L("1 drill/jour")),pg("sequences",L("2 stages en gratuit")),pg("tirasec",L("1 séance/jour")),pg("montre",G)]],
  ["3",T("Je regarde ma cible"),T("Après la série"),[pg("analyse",L("2 séances/jour")),pg("calibrage",G),lib("analyse","🧭","Réglage optique","Calculer les corrections en clics pour recentrer son groupement.",P,1)]],
  ["4",T("Je garde et je progresse"),T("Tout est enregistré"),[pg("historique",L("2 dernières séances")),lib("historique","📄","Export PDF","Un rapport complet de la séance",P,1),lib("analyse","📲","Partager","Une image de mon bilan",G),lib("reglages","💾","Sauvegarde","Un fichier pour changer de téléphone",G)]]];
 const jeton=x=>`<a class="jeton${x.pro?" p":""}" href="#/${x.k}"><span class="ico">${x.ico}</span><span><b>${x.nom}</b><small>${x.sub}</small>${x.b}</span></a>`;
 const dia=`${RACINE}doc/${LG==="fr"?"diagramme-fonctionnel":"functional-diagram"}.html`;
 app.innerHTML=`<a class="retour" href="#/">← ${u().som}</a><h1>${T("TARAN+ en un coup d'œil")}</h1><p class="chapo">${T("Le parcours d'un tireur dans l'appli, en 4 étapes. Touchez une fonction pour ouvrir sa page.")}</p>
 <div class="legende-fp"><b>${T("Gratuit ou Pro ?")}</b>${G}${L("Gratuit avec limites")}${P}</div>
 <div class="flux">${E.map(([n,t,q,js],i)=>`<section class="etape"><header><span class="num">${n}</span><div><h2>${t}</h2><div class="q">${q}</div></div></header><div class="jetons">${js.map(jeton).join("")}</div></section>${i<3?'<div class="fleche" aria-hidden="true">↓</div>':""}`).join("")}</div>
 <div class="pro-encart"><h2>🔒 ${T("Passer à Pro")}</h2><p>${T("Un achat unique, sans abonnement : plus aucune limite, et le réglage optique et l'export PDF. Rien n'est jamais effacé en version gratuite.")}</p></div>
 <div class="tel"><span class="ico">🔒</span><p><b>${T("Tout reste sur votre téléphone.")}</b> ${T("Vos photos, séances et armes ne sont envoyées nulle part. Seule votre sauvegarde ou un PDF quitte l'appli, quand vous le décidez.")}</p></div>
 <div class="liens"><a href="#/demarrage">${T("Démarrage rapide")} →</a><a href="${dia}" target="_blank" rel="noopener">${T("Diagramme fonctionnel détaillé (pour les curieux)")} →</a></div>`;
}
function lancerTimer(etape){
 const lcd=document.getElementById("lcd"),etat=document.getElementById("lcdEtat"),g=document.getElementById("coups");
 const tirs=[1.12,1.38,1.31,1.47,1.29]; let t=0,n=0;
 etat.textContent=T(etape===0?"Mode : 3 s / 7 s":etape===1?"Attention…":"Série en cours");
 if(etape===0){lcd.textContent=nb("3.00");return}
 if(etape===1){let c=0;timerHandle=setInterval(()=>{c=(c+1)%4;etat.textContent=T(c<3?"Attention…":"BIP !");lcd.textContent=c<3?nb("0.00"):T("BIP")},700);return}
 g.innerHTML="";
 timerHandle=setInterval(()=>{
  if(n>=tirs.length){ if(etape===3){etat.textContent=T("Moyenne 1,31 s · meilleur 1,12 s")} return}
  t+=tirs[n]; lcd.textContent=nb(t.toFixed(2));
  g.insertAdjacentHTML("beforeend",`<circle cx="${60+n*50}" cy="136" r="5" fill="var(--vert)"/>`);
  etat.textContent=T("Coup {0} : {1} s",n+1,nb(tirs[n].toFixed(2))); n++;
 },900);
}
function route(){const k=location.hash.replace(/^#\/?/,"");clearInterval(timerHandle);k?page(k):accueil();window.scrollTo(0,0)}
window.addEventListener("hashchange",route);choisirLangue(langueDepart());
