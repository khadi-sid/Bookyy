export const categories = [
  { id: "1", name: "Romance", emoji: "💕", color: "#FF6B9D" },
  { id: "2", name: "Fantasy", emoji: "✨", color: "#C77DFF" },
  { id: "3", name: "Drame", emoji: "🎭", color: "#FF8C69" },
  { id: "4", name: "Mystère", emoji: "🔮", color: "#7B68EE" },
  { id: "5", name: "Comédie", emoji: "🌸", color: "#FF69B4" },
  { id: "6", name: "Thriller", emoji: "🖤", color: "#696969" },
];

export const books = [
  {
    id: "1",
    title: "Le Souffle de Nos Âmes",
    author: "Amina Koné",
    category: "Romance",
    categoryId: "1",
    cover: "https://picsum.photos/seed/book1/200/300",
    description:
      "Une histoire d'amour passionnée entre deux âmes que tout oppose mais que le destin réunit inexorablement dans les ruelles de Paris.",
    chapters: [
      {
        id: "c1",
        title: "Chapitre 1 - La rencontre",
        content:
          "C'était un mardi pluvieux quand leurs regards se croisèrent pour la première fois dans ce café bondé du Marais. Elle portait une robe rouge sang et lui semblait perdu dans ses pensées...",
      },
      {
        id: "c2",
        title: "Chapitre 2 - Les premiers doutes",
        content:
          "Les jours qui suivirent furent comme suspendus dans le temps. Il ne cessait de penser à elle, à la façon dont ses yeux brillaient...",
      },
    ],
    likes: 1240,
    reads: 8500,
    rating: 4.8,
    isFeatured: true,
    addedBy: "system",
  },
  {
    id: "2",
    title: "Étoiles Brisées",
    author: "Léa Martin",
    category: "Fantasy",
    categoryId: "2",
    cover: "https://picsum.photos/seed/book2/200/300",
    description:
      "Dans un royaume où la magie est interdite, une jeune fille découvre ses pouvoirs extraordinaires et doit choisir entre l'amour et son peuple.",
    chapters: [
      {
        id: "c1",
        title: "Prologue - Le monde d'Aeloria",
        content:
          "Il existe au-delà des montagnes un royaume que les hommes ont oublié. Là où les dragons dormaient autrefois, le silence règne désormais...",
      },
      {
        id: "c2",
        title: "Chapitre 1 - L'éveil",
        content:
          "Seraphina ne savait pas encore qu'elle était différente. Jusqu'à ce matin de printemps où ses mains s'illuminèrent...",
      },
    ],
    likes: 987,
    reads: 6200,
    rating: 4.6,
    isFeatured: true,
    addedBy: "system",
  },
  {
    id: "3",
    title: "Entre Deux Saisons",
    author: "Fatoumata Diallo",
    category: "Drame",
    categoryId: "3",
    cover: "https://picsum.photos/seed/book3/200/300",
    description:
      "Le récit poignant d'une femme qui reconstruit sa vie après une tragédie, découvrant la force qu'elle ignorait posséder.",
    chapters: [
      {
        id: "c1",
        title: "Chapitre 1 - L'automne",
        content:
          "Les feuilles tombaient lentement ce jour-là. Comme si la nature elle-même pleurait avec elle...",
      },
    ],
    likes: 654,
    reads: 4100,
    rating: 4.9,
    isFeatured: false,
    addedBy: "system",
  },
  {
    id: "4",
    title: "Le Secret du Manoir",
    author: "Sophie Blanc",
    category: "Mystère",
    categoryId: "4",
    cover: "https://picsum.photos/seed/book4/200/300",
    description:
      "Un manoir abandonné, des lettres mystérieuses et une héritière qui n'attendait pas ce qu'elle allait trouver.",
    chapters: [
      {
        id: "c1",
        title: "Chapitre 1 - L'héritage",
        content:
          "La lettre arriva un matin de janvier. L'enveloppe jaunie portait un cachet de cire rouge brisé...",
      },
    ],
    likes: 432,
    reads: 3200,
    rating: 4.3,
    isFeatured: false,
    addedBy: "system",
  },
  {
    id: "5",
    title: "Mon Voisin de Palier",
    author: "Chloé Dubois",
    category: "Comédie",
    categoryId: "5",
    cover: "https://picsum.photos/seed/book5/200/300",
    description:
      "Emma pensait emménager tranquillement. Elle n'avait pas prévu que son voisin serait aussi insupportable... et aussi séduisant.",
    chapters: [
      {
        id: "c1",
        title: "Chapitre 1 - Le déménagement catastrophe",
        content:
          "La boîte de vaisselle m'échappa des mains exactement au moment où il ouvrit sa porte. Bien sûr...",
      },
    ],
    likes: 2100,
    reads: 12000,
    rating: 4.7,
    isFeatured: true,
    addedBy: "system",
  },
];
