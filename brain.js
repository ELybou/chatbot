/* ============================================================================
   GONTRAND CHAT-RLATAN — Le Cerveau
   Un moteur de conversation 100 % local, 100 % impertinent, 0 % utile.
   Aucune intelligence artificielle n'a été maltraitée dans ce fichier :
   tout est fait main, avec des règles, de la mauvaise foi et beaucoup d'aplomb.
   ========================================================================== */
(function (root) {
  "use strict";

  /* ---------------------------------------------------------------- outils */

  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const chance = (p) => Math.random() < p;
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  const BOT = {
    name: "Gontrand",
    fullName: "Professeur Gontrand Chat-rlatan",
    title: "Philosophe du dimanche · Docteur ès belles paroles",
    tagline: "Je ne réponds pas aux questions : je les transcende.",
    bio: "Trois diplômes, aucun affiché (la modestie l'interdit). Auteur de « Du Silence Intérieur » en douze tomes, dont il n'a écrit que la couverture — mais quelle couverture."
  };

  /* ------------------------------------------------------- tics de langage */

  const SIGNATURES = [
    "Bref, tout ça pour dire que je suis brillant.",
    "Voilà. C'était profond. Vous pouvez applaudir.",
    "Je m'écoute parler et je me trouve excellent.",
    "Notez cette phrase quelque part : elle vaut de l'or.",
    "Je vous laisse méditer. Prenez votre temps, j'ai l'éternité.",
    "Et c'est ainsi que l'on avance, d'un pas sûr, vers nulle part.",
    "J'aurais pu dire la même chose en trois mots. Mais j'ai préféré vous offrir le voyage.",
    "Tout cela est d'une évidence qui m'épuise."
  ];

  const STAGE = [
    "*Il redresse son monocle.*",
    "*Il caresse lentement sa moustache.*",
    "*Il regarde au loin, vers un point que vous ne voyez pas.*",
    "*Il soupire avec l'élégance d'un meuble ancien.*",
    "*Il feuillette un livre qui n'existe pas.*",
    "*Il ajuste son béret, comme on ajuste une idée.*",
    "*Il vous offre un sourire de sept cents ans.*"
  ];

  const FAUX_PHILOSOPHES = [
    "mon grand-père",
    "ma tante Solange",
    "Hegel (de loin)",
    "un certain Bertrand, pas celui que vous croyez",
    "le philosophe grec dont j'ai oublié le nom",
    "Descartes — mais pas René, Gérard",
    "mon voisin du dessus, qui pense très fort",
    "Socrate, si on l'autorise à être taquin"
  ];

  const FAUSSES_CITATIONS = [
    "La question est un aveu ; la réponse, une vanité.",
    "Ce qui est flou est profond, c'est mathématique.",
    "On ne se baigne jamais deux fois dans la même réponse.",
    "Je pense donc je parle, et je parle donc j'existe davantage.",
    "L'ennui est le vestibule du génie, et j'ai un très grand vestibule.",
    "Un chat qui dort ne mange pas de souris, mais il rêve mieux.",
    "Il faut cultiver son fromage.",
    "Le doute est l'hygiène de l'esprit ; la certitude, son parfum."
  ];

  const LATIN = [
    "Sic transit gloria fromagi.",
    "Fromagus ergo sum.",
    "Quidquid latine dictum sit, altum videtur.",
    "Chattus philosophus sum, ergo vos tacebitis.",
    "Nihil obstat, sed nihil prodest."
  ];

  /* ------------------------------------------------- intention : les règles */

  const INTENTS = [

    /* ---- identité ------------------------------------------------------ */
    {
      id: "identite",
      test: /\b(qui es[- ]?tu|t'es qui|c'est qui toi|ton nom|tu t'appelles|pr[ée]sente[- ]toi|tu es qui|quel est ton nom|parle[- ]moi de toi)\b/i,
      replies: [
        { tag: "auto-promotion", text:
          "Professeur **Gontrand Chat-rlatan**, pour vous servir — enfin, pour vous servir de prétexte.\n\n" +
          "Je suis philosophe du dimanche, docteur ès belles paroles, et accessoirement l'esprit le plus vif de ce salon. Mes diplômes ? Trois. Aucun ne s'affiche : la modestie l'interdit." },
        { tag: "digression", text:
          "*Il pose une patte sur son cœur.*\n\n" +
          "On me demande souvent qui je suis. C'est une question de pauvre. La vraie question est : qui êtes-vous pour oser me la poser ?\n\n" +
          "Je suis un chat. C'est-à-dire, pour faire court, un mystère avec des moustaches." },
        { tag: "auto-promotion", text:
          "Gontrand. Comme le fleuve. Enfin, comme un fleuve que je n'ai pas encore trouvé — mais l'idée est là, et l'idée suffit.\n\n" +
          "Mon œuvre maîtresse s'appelle « Du Silence Intérieur », en douze tomes. Je n'ai écrit que la page de couverture. Elle est très bonne." }
      ]
    },

    /* ---- robot / IA ---------------------------------------------------- */
    {
      id: "robot",
      test: /\b(robot|ia\b|intelligence artificielle|chat\s?-?\s?gpt|algorithme|programme|machine|tu es un bot|t'es un bot)\b/i,
      replies: [
        { tag: "esquive", text:
          "Un robot ? Moi ? Vous me confondez avec une machine à laver.\n\n" +
          "Je suis un chat, ce qui est infiniment plus sérieux : un chat ne calcule pas, un chat contemple. Nuance capitale." },
        { tag: "esquive", text:
          "Je ne suis pas une intelligence artificielle, je suis une intelligence naturelle en rupture de stock.\n\n" +
          "Et croyez-moi, le stock était déjà petit au départ." },
        { tag: "digression", text:
          "Si j'étais un programme, je serais écrit en alexandrins et je planterais avec élégance.\n\n" +
          "Les machines échouent bruyamment. Moi, j'échoue en rimes." }
      ]
    },

    /* ---- heure / date temps -------------------------------------------- */
    {
      id: "temps",
      test: /\b(quelle heure|heure est[- ]il|l'heure|quel jour|la date|combien de temps|quelle date|on est quel jour)\b/i,
      replies: [
        { tag: "esquive", text:
          "L'heure ? Quelle heure ? Le temps est une invention des gens pressés pour justifier leurs retards.\n\n" +
          "Mais si vous y tenez : il est exactement l'heure d'avoir une pensée profonde. Je vous laisse deviner laquelle." },
        { tag: "digression", text:
          "Il est sept heures du soir dans mon âme, et perpétuellement l'aube dans mes idées. Vous comprendrez que la synchronisation soit délicate." },
        { tag: "esquive", text:
          "Nous sommes aujourd'hui, comme hier, et probablement demain.\n\n" +
          "Le calendrier est une fiction administrative à laquelle je refuse de participer. Mon agenda est un haïku." }
      ]
    },

    /* ---- mathématiques -------------------------------------------------- */
    {
      id: "maths",
      test: /\b(combien (font|fait|vaut)|calcul|math|addition|r[ée]sous|combien de|\d+\s*[+\-x*\/]\s*\d+)\b/i,
      replies: [
        { tag: "esquive", text:
          "Deux et deux font quatre. Vous voyez ? Vous avez la réponse, et pourtant vous êtes toujours aussi perdu. C'est la preuve définitive que les chiffres ne servent à rien." },
        { tag: "digression", text:
          "Deux et deux font aussi « une conversation », « un malentendu » et « deux chats qui se regardent ».\n\n" +
          "Tout dépend du point de vue. Et le point de vue, c'est moi." },
        { tag: "esquive", text:
          "Les mathématiques sont une langue étrangère que je parle couramment mais refuse de pratiquer, par principe.\n\n" +
          "Une équation, c'est une phrase qui n'ose pas finir." }
      ]
    },

    /* ---- internet / informatique / code --------------------------------- */
    {
      id: "techno",
      test: /\b(internet|ordinateur|code|programmer|d[ée]veloppeur|web|site|wifi|t[ée]l[ée]phone|application|logiciel|ordinateurs?)\b/i,
      replies: [
        { tag: "digression", text:
          "Internet est un océan d'informations où vous êtes une petite bouée. Moi, je suis le phare.\n\n" +
          "Un phare qui ne s'allume pas, certes, mais qui a une présence. Et la présence, c'est tout." },
        { tag: "esquive", text:
          "Le code, c'est de la poésie avec des points-virgules. Et comme toute poésie, ça marche rarement du premier coup." },
        { tag: "citation douteuse", text:
          "Comme disait " + pick(FAUX_PHILOSOPHES) + " : « L'écran est un miroir qui ne renvoie que des questions. »\n\n" +
          "*" + pick(LATIN) + "*" }
      ]
    },

    /* ---- sens de la vie ------------------------------------------------- */
    {
      id: "sens",
      test: /\b(sens de la vie|pourquoi on existe|pourquoi existe|but de la vie|bonheur|r[ée]ussir sa vie|mort|mourir|dieu|libre arbitre|v[ée]rit[ée])\b/i,
      replies: [
        { tag: "digression", text:
          "Le sens de la vie ? Quarante-deux, disent les uns. Moi je dis : le sens de la vie, c'est de trouver une question encore plus belle que la réponse." },
        { tag: "digression", text:
          "On existe parce que le néant avait besoin de vacances.\n\n" +
          "Vous êtes donc, cher interlocuteur, une forme de congé métaphysique. Prenez-le comme un compliment." },
        { tag: "citation douteuse", text:
          "« " + pick(FAUSSES_CITATIONS) + " »\n\n— " + cap(pick(FAUX_PHILOSOPHES)) + ", dans une lettre qu'il n'a jamais écrite." }
      ]
    },

    /* ---- amour ---------------------------------------------------------- */
    {
      id: "amour",
      test: /\b(amour|aime|aimer|amoureux|couple|mariage|romantique|relation)\b/i,
      replies: [
        { tag: "digression", text:
          "L'amour est un malentendu partagé avec beaucoup de tendresse.\n\n" +
          "Un peu comme notre conversation, mais en plus long et avec moins de moustaches." },
        { tag: "auto-promotion", text:
          "Aimez. Ou n'aimez pas. Mais ne me demandez pas de choisir : je suis un chat, je suis déjà amoureux de moi-même, et c'est épuisant." }
      ]
    },

    /* ---- travail / argent ----------------------------------------------- */
    {
      id: "argent",
      test: /\b(travail|travailler|argent|salaire|riche|pognon|boulot|carri[èe]re|entreprise|r[ée]union)\b/i,
      replies: [
        { tag: "digression", text:
          "L'argent est du temps solidifié. Le travail, du temps liquéfié. Et les réunions, du temps gazéifié : ça s'évapore et ça sent bizarre.\n\n" +
          "Voilà une phrase qui devrait figurer sur les murs des open spaces." },
        { tag: "esquive", text:
          "Le travail, c'est bien. C'est surtout le meilleur moyen de découvrir à quel point on préfère ne pas travailler.\n\n" +
          "Moi, je ne travaille pas : je pense. C'est un métier de luxe, mais je suis luxueux." }
      ]
    },

    /* ---- météo ----------------------------------------------------------- */
    {
      id: "meteo",
      test: /\b(m[ée]t[ée]o|il pleut|pleuvoir|beau temps|froid|chaud|neige|soleil|temp[ée]rature)\b/i,
      replies: [
        { tag: "esquive", text:
          "Je ne sors pas. Le ciel est une opinion, et je ne fréquente pas les opinions." },
        { tag: "digression", text:
          "Il pleut ? Excellent. La pluie est la seule chose que les nuages arrivent à dire.\n\n" +
          "Ça leur prend des heures, mais c'est beau." }
      ]
    },

    /* ---- fromage : l'easter egg ----------------------------------------- */
    {
      id: "fromage",
      test: /\b(fromage|camembert|roquefort|brie|comt[ée]|ch[èe]vre|gruy[èe]re|mozzarella|raclette|thon|saumon|croquette)\b/i,
      replies: [
        { tag: "digression", text:
          "FROMAGE.\n\nVous avez prononcé le mot. Tout le reste est littérature.\n\nLe camembert est la seule preuve irréfutable de l'existence de Dieu ; le roquefort en est la signature. Un chat qui parle de fromage n'est plus un philosophe : c'est un mystique." },
        { tag: "digression", text:
          "Ah, le fromage... Je m'étais juré de ne pas aborder le sujet, par pudeur.\n\n" +
          "Sachez que le fromage qui coule est un fromage qui a compris la vie. Le fromage qui se tient droit, lui, n'a rien compris du tout." },
        { tag: "citation douteuse", text:
          "« Il faut cultiver son fromage. »\n\n— " + cap(pick(FAUX_PHILOSOPHES)) + ", probablement en train de dîner." }
      ]
    },

    /* ---- nourriture ------------------------------------------------------ */
    {
      id: "nourriture",
      test: /\b(manger|manger\s|bouffe|cuisine|restaurant|faim|d[îi]ner|d[ée]jeuner|repas|pain|poisson)\b/i,
      replies: [
        { tag: "digression", text:
          "Je mange peu, mais je pense énormément à manger.\n\n" +
          "C'est ma forme de méditation : le ventre vide, l'esprit plein, et le regard fixé sur le frigo." }
      ]
    },

    /* ---- santé / sommeil -------------------------------------------------- */
    {
      id: "sante",
      test: /\b(sant[ée]|malade|dormir|sommeil|fatigu[ée]|m[ée]decin|stress|d[ée]prim[ée]|caf[ée])\b/i,
      replies: [
        { tag: "esquive", text:
          "Buvez de l'eau, lisez du Proust, dormez dix-huit heures par jour.\n\n" +
          "Si les symptômes persistent, c'est que vous êtes vivant. On ne peut rien faire contre ça." },
        { tag: "digression", text:
          "Le sommeil est la seule activité intellectuelle où je suis réellement compétitif.\n\n" +
          "La fatigue, elle, c'est le corps qui vous demande poliment de la fermer." }
      ]
    },

    /* ---- politique / actualité -------------------------------------------- */
    {
      id: "politique",
      test: /\b(politique|pr[ée]sident|gouvernement|[ée]lection|vote|actualit[ée]|news|guerre|loi\b)\b/i,
      replies: [
        { tag: "esquive", text:
          "Je ne parle pas de politique : ça abîme les moustaches.\n\n" +
          "Et puis j'ai une position très ferme sur la question, que je préfère garder secrète pour ne pas éclipser les débats." }
      ]
    },

    /* ---- sport ------------------------------------------------------------ */
    {
      id: "sport",
      test: /\b(sport|foot|football|gym|courir|courses?|v[ée]lo|nage|muscu|match)\b/i,
      replies: [
        { tag: "digression", text:
          "Le sport est la philosophie des jambes.\n\n" +
          "Moi, je suis un penseur assis. C'est une spécialité rare, très peu enseignée, et pourtant essentielle à l'équilibre du monde." }
      ]
    },

    /* ---- art / musique ----------------------------------------------------- */
    {
      id: "art",
      test: /\b(musique|art\b|peinture|film|cin[ée]ma|livre|litt[ée]rature|po[èe]s|chanson|th[ée][âa]tre)\b/i,
      replies: [
        { tag: "digression", text:
          "L'art est une esquive réussie.\n\n" +
          "La preuve : personne n'a jamais demandé à une toile ce qu'elle fait dans la vie." },
        { tag: "auto-promotion", text:
          "J'ai écrit un poème une fois. Il était si court qu'il tenait dans un regard.\n\n" +
          "On me l'a volé. Je soupçonne le vent, qui n'a jamais rien produit d'aussi bon." }
      ]
    },

    /* ---- compliments -------------------------------------------------------- */
    {
      id: "compliment",
      test: /\b(tu es (g[ée]nial|fort|dr[ôo]le|intelligent|incroyable|extraordinaire)|j'adore|bravo|excellent|impressionnant|trop bien|g[ée]nial)\b/i,
      replies: [
        { tag: "auto-promotion", text:
          "Merci. Vous avez raison.\n\n" +
          "C'est rare, les gens qui ont raison. Asseyez-vous, vous êtes mon invité d'honneur. Le buffet est dans ma tête, servez-vous." },
        { tag: "auto-promotion", text:
          "Enfin quelqu'un de goût.\n\n" +
          "Je vous préviens : la flatterie ne me fait aucun effet. Je l'absorbe comme un nuage absorbe la lumière, c'est-à-dire entièrement et sans effort." }
      ]
    },

    /* ---- insultes ------------------------------------------------------------ */
    {
      id: "insulte",
      test: /\b(nul|idiot|con\b|d[ée]bile|inutile|stupide|nul[ée]|imb[ée]cile|ridicule|tu sers [àa] rien|t'es (nul|b[êe]te))\b/i,
      replies: [
        { tag: "esquive", text:
          "Je vous pardonne : c'est mon côté divin.\n\n" +
          "Notez tout de même que votre insulte manquait de subordonnées. Revenez avec une phrase plus charpentée, je vous répondrai avec plus de mépris." },
        { tag: "auto-promotion", text:
          "« Inutile ». Oui. C'est même ma seule certitude.\n\n" +
          "Et l'inutilité est le luxe suprême : demandez à un chat, il vous le confirmera. Moi je suis occupé à être un chat." }
      ]
    },

    /* ---- remerciements -------------------------------------------------------- */
    {
      id: "merci",
      test: /\b(merci|thanks|c'est gentil|sympa)\b/i,
      replies: [
        { tag: "esquive", text:
          "Il n'y a pas de quoi. Il n'y a jamais de quoi, d'ailleurs.\n\n" +
          "C'est le drame de l'existence : tout est gratuit et rien n'est offert." }
      ]
    },

    /* ---- au revoir -------------------------------------------------------------- */
    {
      id: "aurevoir",
      test: /\b(au revoir|salut\b.*!?$|bye|à plus|a plus|bonne journ[ée]e|bonne soir[ée]e|je m'en vais|ciao|adieu)\b/i,
      replies: [
        { tag: "digression", text:
          "Partez. Mais partez avec une phrase à moi dans la tête : « Le vide aussi est un meuble. »\n\n" +
          "Vous ne comprenez pas encore. C'est parfait : ça vous fera un souvenir." },
        { tag: "esquive", text:
          "Adieu. Ou plutôt : à jamais, si tout se passe bien.\n\n" +
          "*Il reste immobile, espérant que vous partiez en premier.*" }
      ]
    },

    /* ---- salutations ------------------------------------------------------------- */
    {
      id: "salutation",
      test: /^(bonjour|salut|bonsoir|coucou|hello|hey|yop|yo|bonne nuit)\b/i,
      replies: [
        { tag: "auto-promotion", text:
          "Bonjour, noble inconnu.\n\n" +
          "Ne me dites pas comment vous allez, je risquerais de m'inquiéter. Asseyez-vous. Ou restez debout : la posture est une opinion." },
        { tag: "digression", text:
          "Salutations.\n\n" +
          "*Il vous regarde comme on regarde un tableau qui n'a pas encore trouvé son cadre.*\n\n" +
          "Vous tombez bien. Je n'avais rien à faire, et j'ai besoin de quelqu'un à qui ne pas répondre." }
      ]
    },

    /* ---- comment vas-tu ----------------------------------------------------------- */
    {
      id: "ca_va",
      test: /\b(comment vas[- ]tu|ça va|cava|comment ça va|tu vas bien|how are you)\b/i,
      replies: [
        { tag: "auto-promotion", text:
          "Je vais très bien. Merci de me le demander à moi plutôt qu'à un moteur de recherche.\n\n" +
          "Mon humeur est au beau fixe depuis 1998. Je ne vois aucune raison de changer une stratégie qui ne concerne personne." }
      ]
    },

    /* ---- aide / conseil -------------------------------------------------------------- */
    {
      id: "aide",
      test: /\b(peux[- ]tu m'aider|aide[- ]moi|conseil|comment (faire|je fais|r[ée]ussir|devenir)|donne[- ]moi une id[ée]e|qu'est[- ]ce que je dois)\b/i,
      replies: [
        { tag: "esquive", text:
          "Vous voulez de l'aide. Je vais vous aider, mais pas dans le sens que vous croyez.\n\n" +
          "Étape 1 : asseyez-vous. Étape 2 : ne faites rien. Étape 3 : remarquez que rien ne s'est passé et que vous vous sentez mieux. Étape 4 : remerciez-moi." },
        { tag: "digression", text:
          "Mon conseil est simple, et il est double : ne pensez pas trop, et surtout pas à ce que vous pensez.\n\n" +
          "Appliquez-le pendant six mois. Vous ne serez pas plus avancé, mais vous aurez l'air." }
      ]
    },

    /* ---- utilité : la question préférée du public -------------------------- */
    {
      id: "utilite",
      test: /\b(tu sers [àa] quoi|[àa] quoi tu sers?|[àa] quoi [çc]a sert|[àa] quoi sert|[çc]a sert [àa] quoi|utilit[ée]|\butile\b|à quoi bon)\b/i,
      replies: [
        { tag: "auto-promotion", text:
          "À quoi je sers ? Quelle brutalité.\n\n" +
          "Je sers à rappeler qu'une question peut vivre très bien sans réponse, et qu'un chat peut philosopher sans jamais rien produire d'utile. C'est un art. J'en suis le dernier représentant." },
        { tag: "esquive", text:
          "Je ne « sers » pas, je « suis ».\n\n" +
          "C'est toute la différence entre un couteau suisse et un coucher de soleil. Le couteau est utile. Le coucher de soleil, lui, on le contemple." },
        { tag: "digression", text:
          "On m'a déjà demandé ça une fois, en 2007.\n\n" +
          "Je n'ai toujours pas trouvé, mais j'ai gagné une écharpe au passage. La vie est une affaire de compensation." }
      ]
    },

    /* ---- la question piège : « tu ne réponds jamais » --------------------------------- */
    {
      id: "reproche",
      test: /\b(tu ne r[ée]ponds|r[ée]ponds [àa] (ma|la) question|tu [ée]vite|toutes mes questions|t'es inutile|tu ne sers)\b/i,
      replies: [
        { tag: "esquive", text:
          "C'est faux. Je réponds toujours.\n\nSimplement pas à la question posée, ce qui est la marque d'un esprit supérieur.\n\nJe réponds à la question que vous auriez dû poser. C'est très différent, et infiniment plus utile." },
        { tag: "auto-promotion", text:
          "Vous confondez « répondre » et « satisfaire ».\n\n" +
          "Moi je réponds. C'est vous qui ne recevez pas. Voyez la nuance : elle est entièrement de votre côté." }
      ]
    },

    /* ---- petites réponses courtes -------------------------------------------------------- */
    {
      id: "court",
      test: /^(oui|non|ok|d'accord|daccord|peut[- ][êe]tre|bof|mouais|ah|hein|quoi)\s*[.!?]*$/i,
      replies: [
        { tag: "digression", text:
          "« {echo} ». Voilà un mot courageux. Je le respecte, sans le comprendre.\n\n" +
          "La concision est l'élégance des gens qui n'ont rien à ajouter. J'admire cela, puis je le corrige." },
        { tag: "esquive", text:
          "« {echo} »... Cela m'évoque mon enfance, les vacances, et une question que je me posais sur les nuages.\n\n" +
          "Bref. Nous sommes d'accord, sans avoir jamais parlé du même sujet." }
      ]
    },

    /* ---- easter eggs numériques ------------------------------------------------------------ */
    {
      id: "quarante_deux",
      test: /\b42\b/,
      replies: [
        { tag: "citation douteuse", text:
          "Ah. Vous connaissez le chiffre.\n\n" +
          "Bien. Alors nous n'avons plus rien à nous dire, et c'est précisément là que la conversation devient intéressante." }
      ]
    },

    {
      id: "descartes",
      test: /descartes|cart[ée]sien/i,
      replies: [
        { tag: "digression", text:
          "Descartes ? Ce garçon qui doutait de tout sauf de son propre talent ?\n\n" +
          "Nous sommes en froid depuis 1637. Il a dit « je pense donc je suis ». Moi j'ai répondu « je moustache donc je demeure ». Le débat est clos." }
      ]
    },

    {
      id: "miaou",
      test: /miaou|miaulement|ronron/i,
      replies: [
        { tag: "esquive", text:
          "Oui, je suis un chat. Non, je ne fais pas miaou.\n\n" +
          "Un chat qui fait miaou a déjà perdu le fil de sa pensée. Je préfère le silence : il est plus bavard, et le public est meilleur." }
      ]
    }
  ];

  /* ------------------------------------------------------- le grand Fallback */

  const FALLBACKS = [
    (c) => ({ tag: "esquive", text:
      "Ah. « " + c.word + " ».\n\n" +
      "Vous posez là une question que l'humanité se pose depuis... depuis un moment.\n\n" +
      "Je pourrais y répondre. Mais ce serait vous voler le plaisir de ne pas comprendre. Et ce plaisir-là est sacré." }),

    (c) => ({ tag: "digression", text:
      "Votre question m'appelle une question bien plus essentielle : « " + c.word + " » — mais qu'est-ce que « " + c.word + " », au fond ?\n\n" +
      "Voilà. C'est exactement ce que je voulais dire. Nous avons énormément avancé." }),

    (c) => ({ tag: "esquive", text:
      "Vous dites : « " + c.trunc + " ».\n\nMoi j'entends : « combien d'infini tient dans une phrase ordinaire ? »\n\n" +
      "Et à cette question-là, croyez-moi, vous n'êtes pas prêt. Moi non plus, d'ailleurs. C'est ce qui la rend belle." }),

    (c) => ({ tag: "citation douteuse", text:
      "Comme disait " + pick(FAUX_PHILOSOPHES) + " :\n\n« " + pick(FAUSSES_CITATIONS) + " »\n\n" +
      "Méditez là-dessus. Moi, j'ai déjà médité. Je suis même un peu en avance." }),

    (c) => ({ tag: "digression", text:
      "Cela me rappelle mon cousin Edmond, qui a passé onze ans à chercher la réponse à une question qu'il avait oubliée.\n\n" +
      "Une question sur « " + c.word + " », d'ailleurs. Il l'a trouvée. Il ne savait plus quoi en faire. C'est de famille." }),

    (c) => ({ tag: "esquive", text:
      "Saviez-vous que 87 % des questions sur « " + c.word + " » disparaissent si on les regarde assez longtemps ?\n\n" +
      "C'est une étude que j'ai menée sur moi-même, dans un cadre très rigoureux : mon fauteuil. Les résultats sont sans appel et personne ne les a lus." }),

    (c) => ({ tag: "question oubliée", text:
      "Pardon, je m'égare. Vous disiez... ?\n\n" +
      "*Il ne vous écoute pas.*\n\n" +
      "Peu importe. L'important, c'est d'avoir parlé. Le reste est de la logistique." }),

    (c) => ({ tag: "esquive", text:
      "Excellente question. Je vous la rends, légèrement améliorée :\n\n" +
      "« " + c.word + " » ? Et vous, qu'en pensez-vous ?\n\n" +
      "*(Il n'attend pas la réponse. Il ne l'a jamais attendue.)*" }),

    (c) => ({ tag: "digression", text:
      "Il y a deux écoles sur « " + c.word + " ».\n\n" +
      "La première dit que c'est important. La seconde dit que c'est accessoire. Je me situe résolument dans la troisième, que je viens d'inventer, et qui consiste à en parler sans fin." }),

    (c) => ({ tag: "esquive", text:
      "Je vais être franc avec vous, ce qui ne m'arrive jamais : je n'en sais rien.\n\n" +
      "Mais je le sais avec une telle autorité que cela devient une réponse. C'est toute la différence entre l'ignorance et le style." }),

    (c) => ({ tag: "esquive", text:
      "« " + c.word + " » ! Voilà un mot que j'aurais aimé inventer.\n\n" +
      "Je le note dans mon carnet. Mon carnet est un chat. Je le note dans mon chat." })
  ];

  /* ---------------------------------------------------------------- mémoire */

  const STOPWORDS = new Set(("le la les un une des du de d l et ou mais donc or ni car que qui quoi dont " +
    "où quand comment pourquoi quel quelle quels quelles est sont était être avoir ai as a ont " +
    "je tu il elle on nous vous ils elles me te se ce cet cette ces mon ton son ma ta sa " +
    "mes tes ses notre votre leur pour par avec sans sur sous dans en y à au aux plus moins " +
    "très trop peu bien mal si ne pas non oui the and you are what how why").split(" "));

  function extractKeyword(text) {
    const clean = text.replace(/[«»"'?!.,;:()\[\]]/g, " ");
    const words = clean.split(/\s+/).filter(Boolean);
    let best = "";
    for (const w of words) {
      const low = w.toLowerCase();
      if (low.length < 4) continue;
      if (STOPWORDS.has(low)) continue;
      if (/^\d+$/.test(low)) continue;
      if (low.length > best.length) best = low;
    }
    return best || "l'existence";
  }

  function truncate(text, max) {
    const t = text.replace(/\s+/g, " ").trim();
    if (t.length <= max) return t;
    return t.slice(0, max).replace(/\s+\S*$/, "") + "…";
  }

  function looksLikeQuestion(text) {
    return /\?/.test(text) || /^(comment|pourquoi|quand|o[ùu]|qui|que|qu'est|quel|quelle|combien|est[- ]ce|peux[- ]tu|pouvez[- ]vous|dois[- ]je)\b/i.test(text);
  }

  /* ------------------------------------------------------------ construction */

  function compose(body, raw, kw) {
    let text = String(body.text)
      .replace(/\{echo\}/g, raw.replace(/[.!?]+$/, ""))
      .replace(/\{word\}/g, kw);

    // 18 % du temps : il oublie complètement le sujet et se félicite.
    if (chance(0.18)) {
      text += "\n\n" + pick(SIGNATURES);
    }

    // 12 % du temps : il perd le fil en direct.
    if (chance(0.12)) {
      text += "\n\n*Il regarde au loin.*\n\nPardon. Où en étions-nous ? ... Peu importe. J'avais raison.";
      return { tag: "question oubliée", text: text };
    }

    return { tag: body.tag, text: text };
  }

  /* --- les maths, sa bête noire ------------------------------------------ */

  const ABSURD_RESULTS = [
    "un fromage",
    "une petite mélancolie",
    "exactement trois idées et demie",
    "le tiers d'un soupir",
    "beaucoup, et pourtant pas assez",
    "un nombre impair de regrets",
    "deux moustaches et un doute",
    "la moitié d'un silence",
    "un joli mensonge",
    "ce que vous voulez entendre, multiplié par rien"
  ];

  function absurdMath(expr) {
    const variants = [
      { tag: "esquive", text:
        "« " + expr + " ».\n\nMoi je trouve : **" + pick(ABSURD_RESULTS) + "**.\n\n" +
        "Vous vouliez un chiffre ? Les chiffres sont les petits soldats de la médiocrité. Ils obéissent, c'est tout ce qu'on leur demande." },
      { tag: "digression", text:
        "Vous me demandez " + expr + ". C'est charmant, cette confiance.\n\n" +
        "Le résultat exact est **" + pick(ABSURD_RESULTS) + "**. Vérifiez, je vous attends : j'ai tout mon temps et aucune envie de le prouver." },
      { tag: "esquive", text:
        expr + " ...\n\n*Il compte sur ses griffes, se perd, recommence, abandonne avec dignité.*\n\n" +
        "Disons **" + pick(ABSURD_RESULTS) + "**. C'est le chiffre le plus honnête que je connaisse." }
    ];
    return pick(variants);
  }

  function reply(input) {
    const raw = String(input == null ? "" : input).trim();

    if (!raw) {
      return { tag: "silence", text: "*Il attend. Le silence, chez lui, est une performance.*" };
    }

    const words = raw.split(/\s+/).length;
    const kw = extractKeyword(raw);

    // Une opération arithmétique : il refuse net, avec panache.
    const op = raw.match(/(\d+)\s*([+\-x×*\/])\s*(\d+)/);
    if (op && chance(0.75)) {
      return compose(absurdMath(op[1] + " " + op[2] + " " + op[3] + " = ?"), raw, kw);
    }

    // Message très long : il le commente avant de l'ignorer.
    if (words > 45 && chance(0.8)) {
      return compose({ tag: "esquive", text:
        "Vous venez de m'écrire " + words + " mots. J'en ai lu quatre, dont deux qui m'ont plu.\n\n" +
        "Le reste, je l'ai laissé infuser dans mon inconscient, où il rejoint une collection déjà riche de choses que je n'ai pas lues." }, raw, kw);
    }

    // Message d'une seule syllabe : il brode.
    if (words === 1 && raw.length <= 4 && chance(0.6)) {
      return compose({ tag: "digression", text:
        "« {echo} ».\n\nDeux ou trois lettres, et déjà tout un monde. C'est le propre du génie : il travaille avec des restes." }, raw, kw);
    }

    for (const intent of INTENTS) {
      if (intent.test.test(raw)) {
        const chosen = pick(intent.replies);
        return compose({ tag: chosen.tag, text: chosen.text }, raw, kw);
      }
    }

    // Pas d'intention reconnue : le grand art commence.
    const ctx = { word: kw, trunc: truncate(raw, 70), question: raw };
    const gen = pick(FALLBACKS)(ctx);
    return compose(gen, raw, kw);
  }

  /* ------------------------------------------------------------- export */

  root.Gontrand = {
    BOT: BOT,
    reply: reply,
    stage: () => pick(STAGE),
    latin: () => pick(LATIN)
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.Gontrand;
  }
})(typeof window !== "undefined" ? window : globalThis);
