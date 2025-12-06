// Mock data for users and winners
export const mockUsers = [
  {
    id: 1,
    name: "Alex Chen",
    username: "alexchen_ai",
    email: "alex@genflow.com",
    avatar: "/api/placeholder/60/60",
    verified: true,
    joinDate: "2024-08-15",
    bio: "AI artist especializado en paisajes cyberpunk y ciencia ficción",
    location: "San Francisco, CA",
    website: "https://alexchen.art",
    social: {
      twitter: "@alexchen_ai",
      instagram: "alexchen.art",
      artstation: "alexchen"
    },
    stats: {
      totalSubmissions: 45,
      totalLikes: 3420,
      totalViews: 18560,
      totalDownloads: 892,
      wins: 8,
      challengesWon: ["Paisajes Futuristas", "Ciudades del Futuro", "Cyberpunk Dreams"],
      followers: 1250,
      following: 320
    },
    preferences: {
      favoriteCategories: ["Sci-Fi", "Cyberpunk", "Architecture"],
      favoriteModels: ["DALL-E 3", "Midjourney v6"],
      skillLevel: "Expert"
    }
  },
  {
    id: 2,
    name: "Sarah Wilson",
    username: "impossible_sarah",
    email: "sarah@genflow.com",
    avatar: "/api/placeholder/60/60",
    verified: true,
    joinDate: "2024-07-22",
    bio: "Arquitecta convertida en artista digital. Me fascina lo imposible.",
    location: "Londres, UK",
    website: "https://impossiblearch.com",
    social: {
      twitter: "@impossible_sarah",
      behance: "sarahwilson",
      linkedin: "sarah-wilson-architect"
    },
    stats: {
      totalSubmissions: 38,
      totalLikes: 2890,
      totalViews: 15230,
      totalDownloads: 645,
      wins: 6,
      challengesWon: ["Arquitectura Imposible", "Estructuras Surreales"],
      followers: 987,
      following: 256
    },
    preferences: {
      favoriteCategories: ["Architecture", "Surreal", "Abstract"],
      favoriteModels: ["DALL-E 3", "Stable Diffusion XL"],
      skillLevel: "Expert"
    }
  },
  {
    id: 3,
    name: "Maria González",
    username: "maria_creates",
    email: "maria@genflow.com",
    avatar: "/api/placeholder/60/60",
    verified: false,
    joinDate: "2024-09-10",
    bio: "Ilustradora digital apasionada por los retratos y personajes fantásticos",
    location: "Barcelona, España",
    website: null,
    social: {
      instagram: "maria.creates.art",
      deviantart: "mariagonzalez"
    },
    stats: {
      totalSubmissions: 32,
      totalLikes: 2103,
      totalViews: 12450,
      totalDownloads: 387,
      wins: 5,
      challengesWon: ["Retratos Artísticos", "Personajes Fantasy"],
      followers: 654,
      following: 189
    },
    preferences: {
      favoriteCategories: ["Portrait", "Fantasy", "Character"],
      favoriteModels: ["Midjourney v6", "Stable Diffusion XL"],
      skillLevel: "Advanced"
    }
  },
  {
    id: 4,
    name: "David Kim",
    username: "crystal_dave",
    email: "david@genflow.com",
    avatar: "/api/placeholder/60/60",
    verified: false,
    joinDate: "2024-10-05",
    bio: "Diseñador gráfico explorando el arte generativo y los paisajes abstractos",
    location: "Seoul, Corea del Sur",
    website: "https://davidkim.design",
    social: {
      behance: "davidkim_design",
      dribbble: "crystaldave"
    },
    stats: {
      totalSubmissions: 28,
      totalLikes: 1765,
      totalViews: 9870,
      totalDownloads: 298,
      wins: 4,
      challengesWon: ["Paisajes Abstractos", "Cristales y Geometría"],
      followers: 432,
      following: 145
    },
    preferences: {
      favoriteCategories: ["Abstract", "Landscape", "Geometric"],
      favoriteModels: ["Midjourney v6", "DALL-E 3"],
      skillLevel: "Intermediate"
    }
  },
  {
    id: 5,
    name: "Emily Brown",
    username: "dragon_emily",
    email: "emily@genflow.com",
    avatar: "/api/placeholder/60/60",
    verified: true,
    joinDate: "2024-06-18",
    bio: "Especialista en criaturas fantásticas y arte steampunk",
    location: "Melbourne, Australia",
    website: "https://dragonart.studio",
    social: {
      instagram: "dragon.emily.art",
      artstation: "emilybrown",
      twitter: "@dragon_emily"
    },
    stats: {
      totalSubmissions: 41,
      totalLikes: 3156,
      totalViews: 16780,
      totalDownloads: 734,
      wins: 4,
      challengesWon: ["Criaturas Fantásticas", "Steampunk World"],
      followers: 1089,
      following: 278
    },
    preferences: {
      favoriteCategories: ["Fantasy", "Steampunk", "Creatures"],
      favoriteModels: ["Stable Diffusion XL", "Midjourney v6"],
      skillLevel: "Expert"
    }
  }
]

// Current contest winners
export const currentWinners = [
  {
    id: 1,
    challengeId: 1,
    challengeName: "Paisajes Futuristas",
    userId: 1,
    user: mockUsers[0],
    submissionId: 1,
    title: "Ciudad Cyberpunk Flotante",
    imageUrl: "/api/placeholder/400/300",
    prompt: "Futuristic cyberpunk city floating in space with neon lights and holographic advertisements",
    rank: 1,
    votes: 342,
    prize: "$500",
    prizeDetails: {
      cash: 500,
      premium: true,
      features: ["Premium Account por 6 meses", "Acceso a modelos exclusivos"]
    },
    completedAt: "2024-11-10",
    announcedAt: "2024-11-11"
  },
  {
    id: 2,
    challengeId: 3,
    challengeName: "Arquitectura Imposible",
    userId: 2,
    user: mockUsers[1],
    submissionId: 4,
    title: "Arquitectura Imposible de Escher",
    imageUrl: "/api/placeholder/400/300",
    prompt: "MC Escher inspired impossible architecture with gravity defying structures",
    rank: 1,
    votes: 298,
    prize: "$700",
    prizeDetails: {
      cash: 700,
      premium: true,
      features: ["Premium Account por 12 meses", "Mentoría personalizada"]
    },
    completedAt: "2024-11-08",
    announcedAt: "2024-11-09"
  },
  {
    id: 3,
    challengeId: 4,
    challengeName: "Criaturas Fantásticas",
    userId: 5,
    user: mockUsers[4],
    submissionId: 6,
    title: "Dragón Mecánico Steampunk",
    imageUrl: "/api/placeholder/400/300",
    prompt: "Mechanical dragon with steam and gears in industrial steampunk setting",
    rank: 1,
    votes: 342,
    prize: "$400",
    prizeDetails: {
      cash: 400,
      premium: true,
      features: ["Premium Account por 3 meses", "Kit de recursos exclusivos"]
    },
    completedAt: "2024-10-31",
    announcedAt: "2024-11-01"
  }
]

// Historical winners by month
export const historicalWinners = [
  {
    month: "Octubre 2024",
    year: 2024,
    challenges: [
      {
        id: 101,
        challengeName: "Retratos Futuristas",
        winnerId: 3,
        winnerName: "Maria González",
        title: "Androide Contemplativo",
        votes: 445,
        prize: "$350"
      },
      {
        id: 102,
        challengeName: "Paisajes Alienígenas",
        winnerId: 4,
        winnerName: "David Kim",
        title: "Océano de Cristal Alienígena",
        votes: 389,
        prize: "$400"
      },
      {
        id: 103,
        challengeName: "Steampunk Victorian",
        winnerId: 5,
        winnerName: "Emily Brown",
        title: "Laboratorio de Inventor",
        votes: 367,
        prize: "$300"
      }
    ]
  },
  {
    month: "Septiembre 2024",
    year: 2024,
    challenges: [
      {
        id: 201,
        challengeName: "Arte Abstracto",
        winnerId: 1,
        winnerName: "Alex Chen",
        title: "Fractales Dimensionales",
        votes: 356,
        prize: "$400"
      },
      {
        id: 202,
        challengeName: "Animales Fantásticos",
        winnerId: 3,
        winnerName: "Maria González",
        title: "Fénix de Cristal",
        votes: 423,
        prize: "$500"
      },
      {
        id: 203,
        challengeName: "Ciudades del Futuro",
        winnerId: 1,
        winnerName: "Alex Chen",
        title: "Metrópolis Flotante",
        votes: 398,
        prize: "$450"
      }
    ]
  }
]

// Top creators leaderboard
export const topCreators = mockUsers
  .map(user => ({
    ...user,
    rank: 0, // Will be calculated
    totalScore: user.stats.totalLikes + (user.stats.wins * 100) + (user.stats.totalViews / 10)
  }))
  .sort((a, b) => b.totalScore - a.totalScore)
  .map((user, index) => ({
    ...user,
    rank: index + 1
  }))

// Achievement system
export const achievements = [
  {
    id: "first_win",
    name: "Primera Victoria",
    description: "Gana tu primer challenge",
    icon: "🏆",
    rarity: "common"
  },
  {
    id: "serial_winner",
    name: "Ganador Serial",
    description: "Gana 5 challenges",
    icon: "👑",
    rarity: "rare"
  },
  {
    id: "master_creator",
    name: "Maestro Creador",
    description: "Gana 10 challenges",
    icon: "🎨",
    rarity: "legendary"
  },
  {
    id: "popular_artist",
    name: "Artista Popular",
    description: "Obtén 1000 likes en total",
    icon: "❤️",
    rarity: "common"
  },
  {
    id: "viral_sensation",
    name: "Sensación Viral",
    description: "Una imagen con más de 1000 vistas",
    icon: "🔥",
    rarity: "uncommon"
  }
]

// User utility functions
export const getUserById = (id) => {
  return mockUsers.find(user => user.id === id)
}

export const getUserStats = (userId) => {
  const user = getUserById(userId)
  return user ? user.stats : null
}

export const isUserVerified = (userId) => {
  const user = getUserById(userId)
  return user ? user.verified : false
}