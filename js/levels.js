/* =========================================================================
   Niveaux de Pouki : décrits en données.
   Chaque niveau = une liste de "morceaux" (chunks) de 12 lignes collés
   bout à bout de gauche à droite. Pour créer un niveau : copier un morceau,
   le modifier, l'ajouter à la liste. Toutes les lignes d'un morceau doivent
   avoir la même largeur (les lignes plus courtes sont complétées par du vide).

   Légende :
     #  sol plein            -  nuage (plateforme traversable par dessous)
     o  gemme                h  cœur bonus
     e  Grisou qui marche    f  Grisou volant
     ^  ressort              c  point de contrôle (fleur)
     m  plateforme mobile ↔  v  plateforme mobile ↕
     P  départ de Pouki      B  arène du boss (le boss arrive quand on la passe)
     g  arc-en-ciel d'arrivée (pour un niveau sans boss)
   ========================================================================= */
window.POUKI_LEVELS = [
  {
    nom: "Vallée grise",
    boss: "nuage",
    chunks: [
      [ // A. départ tranquille
        "                      ",
        "                      ",
        "                      ",
        "                      ",
        "                      ",
        "                      ",
        "                      ",
        "             ooo      ",
        "            -----     ",
        "  P   o o o           ",
        "######################",
        "######################"
      ],
      [ // B. premier trou + premier Grisou
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "         o              ",
        "       o   o            ",
        "                 e      ",
        "######   ###############",
        "######   ###############"
      ],
      [ // C. escalier de nuages
        "                        ",
        "                        ",
        "                        ",
        "               o o o    ",
        "             -------    ",
        "         o o            ",
        "        -----           ",
        "   o o                  ",
        "  -----                 ",
        "           e            ",
        "########################",
        "########################"
      ],
      [ // D. le ressort et le grand mur
        "                    ",
        "                    ",
        "                    ",
        "         oo         ",
        "        ####        ",
        "     o  ####        ",
        "     o  ####        ",
        "     o  ####   o    ",
        "        ####  o o   ",
        "     ^  ####        ",
        "####################",
        "####################"
      ],
      [ // E. point de contrôle 1
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "    c     ",
        "##########",
        "##########"
      ],
      [ // F. plateformes mobiles au-dessus du vide
        "                            ",
        "                            ",
        "                            ",
        "                            ",
        "                            ",
        "                            ",
        "       o    o     o         ",
        "                            ",
        "       m          m         ",
        "            o               ",
        "####        ###        #####",
        "####        ###        #####"
      ],
      [ // G. Grisous et cœur
        "                          ",
        "                          ",
        "                          ",
        "                          ",
        "                          ",
        "                          ",
        "                          ",
        "    o o   f               ",
        "   -----       ooo        ",
        "     e         e     h    ",
        "##########################",
        "##########################"
      ],
      [ // H. ascenseur et trou à franchir (dash ou double saut)
        "                            ",
        "                            ",
        "                            ",
        "                            ",
        "         oooo               ",
        "        ######              ",
        "                            ",
        "     v                      ",
        "                o o o o     ",
        "                         e  ",
        "################     #######",
        "################     #######"
      ],
      [ // I. point de contrôle 2
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "          ",
        "  h c     ",
        "##########",
        "##########"
      ],
      [ // J. chemin dans les nuages
        "                              ",
        "                              ",
        "                              ",
        "   o o o o o o                ",
        "  -------------               ",
        "                              ",
        "                     ooo      ",
        "                    -----     ",
        "                              ",
        "  ^           e        e      ",
        "######   ######    ###########",
        "######   ######    ###########"
      ],
      [ // K. arène du Nuage Grognon (doit faire au moins 22 de large)
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "                        ",
        "    c h B               ",
        "########################",
        "########################"
      ]
    ]
  }
];
