// Mock data for gallery images
export const mockGalleryImages = [
  {
    id: 1,
    title: "Ciudad Cyberpunk Flotante",
    prompt: "Futuristic cyberpunk city floating in space with neon lights and holographic advertisements, ultra detailed, 8k, cinematic lighting",
    imageUrl: "/api/placeholder/400/300",
    author: {
      id: 1,
      name: "Alex Chen",
      username: "alexchen_ai",
      avatar: "/api/placeholder/40/40",
      verified: true
    },
    likes: 234,
    views: 1200,
    downloads: 45,
    challenge: {
      id: 1,
      name: "Paisajes Futuristas"
    },
    category: "Sci-Fi",
    tags: ["cyberpunk", "futuristic", "city", "neon", "space"],
    isWinner: true,
    rank: 1,
    createdAt: "2024-11-10T14:30:00Z",
    updatedAt: "2024-11-10T14:30:00Z",
    metadata: {
      width: 1024,
      height: 768,
      format: "PNG",
      model: "DALL-E 3",
      seed: 1234567890,
      steps: 30,
      cfg: 7.5
    }
  },
  {
    id: 2,
    title: "Bosque Alienígena Bioluminiscente",
    prompt: "Alien forest with bioluminescent trees and floating islands, purple and blue glowing flora, mystical atmosphere",
    imageUrl: "/api/placeholder/400/300",
    author: {
      id: 2,
      name: "Maria González",
      username: "maria_creates",
      avatar: "/api/placeholder/40/40",
      verified: false
    },
    likes: 187,
    views: 890,
    downloads: 32,
    challenge: {
      id: 1,
      name: "Paisajes Futuristas"
    },
    category: "Fantasy",
    tags: ["alien", "forest", "bioluminescent", "fantasy", "mystical"],
    isWinner: false,
    rank: null,
    createdAt: "2024-11-10T12:15:00Z",
    updatedAt: "2024-11-10T12:15:00Z",
    metadata: {
      width: 1024,
      height: 1024,
      format: "PNG",
      model: "Midjourney v6",
      seed: 987654321,
      steps: 25,
      cfg: 8.0
    }
  },
  {
    id: 3,
    title: "Retrato Steampunk Victoriano",
    prompt: "Victorian steampunk portrait with mechanical elements, brass gears, vintage goggles, detailed face, professional lighting",
    imageUrl: "/api/placeholder/400/300",
    author: {
      id: 3,
      name: "John Smith",
      username: "steamjohn",
      avatar: "/api/placeholder/40/40",
      verified: true
    },
    likes: 156,
    views: 645,
    downloads: 28,
    challenge: {
      id: 2,
      name: "Retratos Artísticos"
    },
    category: "Portrait",
    tags: ["steampunk", "victorian", "portrait", "mechanical", "vintage"],
    isWinner: false,
    rank: null,
    createdAt: "2024-11-10T10:45:00Z",
    updatedAt: "2024-11-10T10:45:00Z",
    metadata: {
      width: 768,
      height: 1024,
      format: "PNG",
      model: "Stable Diffusion XL",
      seed: 456789123,
      steps: 40,
      cfg: 9.0
    }
  },
  {
    id: 4,
    title: "Arquitectura Imposible de Escher",
    prompt: "MC Escher inspired impossible architecture with gravity defying structures, infinite stairs, optical illusion, black and white",
    imageUrl: "/api/placeholder/400/300",
    author: {
      id: 4,
      name: "Sarah Wilson",
      username: "impossible_sarah",
      avatar: "/api/placeholder/40/40",
      verified: true
    },
    likes: 298,
    views: 1456,
    downloads: 67,
    challenge: {
      id: 3,
      name: "Arquitectura Imposible"
    },
    category: "Architecture",
    tags: ["escher", "impossible", "architecture", "illusion", "stairs"],
    isWinner: true,
    rank: 1,
    createdAt: "2024-11-09T16:20:00Z",
    updatedAt: "2024-11-09T16:20:00Z",
    metadata: {
      width: 1024,
      height: 1024,
      format: "PNG",
      model: "DALL-E 3",
      seed: 789123456,
      steps: 35,
      cfg: 7.0
    }
  },
  {
    id: 5,
    title: "Océano de Cristal",
    prompt: "Crystal ocean with geometric waves under aurora sky, transparent water, crystalline formations, ethereal lighting",
    imageUrl: "/api/placeholder/400/300",
    author: {
      id: 5,
      name: "David Kim",
      username: "crystal_dave",
      avatar: "/api/placeholder/40/40",
      verified: false
    },
    likes: 201,
    views: 987,
    downloads: 41,
    challenge: {
      id: 1,
      name: "Paisajes Futuristas"
    },
    category: "Abstract",
    tags: ["crystal", "ocean", "geometric", "aurora", "ethereal"],
    isWinner: false,
    rank: null,
    createdAt: "2024-11-09T14:10:00Z",
    updatedAt: "2024-11-09T14:10:00Z",
    metadata: {
      width: 1536,
      height: 1024,
      format: "PNG",
      model: "Midjourney v6",
      seed: 123789456,
      steps: 28,
      cfg: 8.5
    }
  },
  {
    id: 6,
    title: "Dragón Mecánico Steampunk",
    prompt: "Mechanical dragon with steam and gears in industrial setting, brass and copper materials, detailed machinery, dynamic pose",
    imageUrl: "/api/placeholder/400/300",
    author: {
      id: 6,
      name: "Emily Brown",
      username: "dragon_emily",
      avatar: "/api/placeholder/40/40",
      verified: true
    },
    likes: 342,
    views: 2100,
    downloads: 89,
    challenge: {
      id: 4,
      name: "Criaturas Fantásticas"
    },
    category: "Fantasy",
    tags: ["dragon", "mechanical", "steampunk", "industrial", "brass"],
    isWinner: true,
    rank: 2,
    createdAt: "2024-11-08T18:35:00Z",
    updatedAt: "2024-11-08T18:35:00Z",
    metadata: {
      width: 1024,
      height: 1024,
      format: "PNG",
      model: "Stable Diffusion XL",
      seed: 654321987,
      steps: 50,
      cfg: 10.0
    }
  }
]

// Categories for filtering
export const imageCategories = [
  { value: "all", label: "Todos", icon: "🎨" },
  { value: "Sci-Fi", label: "Ciencia Ficción", icon: "🚀" },
  { value: "Fantasy", label: "Fantasía", icon: "🐉" },
  { value: "Portrait", label: "Retratos", icon: "👤" },
  { value: "Architecture", label: "Arquitectura", icon: "🏛️" },
  { value: "Abstract", label: "Abstracto", icon: "🎭" },
  { value: "Landscape", label: "Paisajes", icon: "🌄" },
  { value: "Character", label: "Personajes", icon: "👥" }
]

// Sorting options
export const sortOptions = [
  { value: "newest", label: "Más Recientes" },
  { value: "popular", label: "Más Populares" },
  { value: "likes", label: "Más Gustados" },
  { value: "views", label: "Más Vistos" },
  { value: "downloads", label: "Más Descargados" }
]

// Filter functions
export const filterImages = (images, filters) => {
  let filtered = [...images]

  // Filter by category
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(img => img.category === filters.category)
  }

  // Filter by search term
  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filtered = filtered.filter(img => 
      img.title.toLowerCase().includes(searchLower) ||
      img.prompt.toLowerCase().includes(searchLower) ||
      img.author.name.toLowerCase().includes(searchLower) ||
      img.tags.some(tag => tag.toLowerCase().includes(searchLower))
    )
  }

  // Filter by winners only
  if (filters.winnersOnly) {
    filtered = filtered.filter(img => img.isWinner)
  }

  // Filter by author
  if (filters.author) {
    filtered = filtered.filter(img => img.author.id === filters.author)
  }

  return filtered
}

// Sort images
export const sortImages = (images, sortBy) => {
  const sorted = [...images]

  switch (sortBy) {
    case 'newest':
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    case 'popular':
      return sorted.sort((a, b) => (b.likes + b.views) - (a.likes + a.views))
    case 'likes':
      return sorted.sort((a, b) => b.likes - a.likes)
    case 'views':
      return sorted.sort((a, b) => b.views - a.views)
    case 'downloads':
      return sorted.sort((a, b) => b.downloads - a.downloads)
    default:
      return sorted
  }
}