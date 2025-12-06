// Mock data for challenges
export const mockChallenges = [
  {
    id: 1,
    title: "Paisajes Futuristas",
    description: "Crea paisajes de ciencia ficción increíbles usando IA. Explora mundos alienígenas, ciudades del futuro, y tecnologías avanzadas.",
    rules: [
      "Usa prompts creativos y detallados",
      "La imagen debe ser original (generada durante el challenge)",
      "Mantén un estilo sci-fi o futurista",
      "Resolución mínima: 512x512"
    ],
    timeLeft: "2 días",
    participants: 24,
    submissions: 18,
    prize: "$500 + Premium Account",
    difficulty: "Intermedio",
    category: "Sci-Fi",
    status: "active",
    startDate: "2024-11-01",
    endDate: "2024-11-15",
    examples: [
      "/api/placeholder/300/200",
      "/api/placeholder/300/200",
      "/api/placeholder/300/200"
    ]
  },
  {
    id: 2,
    title: "Retratos Artísticos",
    description: "Genera retratos con estilos artísticos únicos",
    rules: [
      "Enfócate en expresiones y emociones",
      "Experimenta con diferentes estilos artísticos",
      "La imagen debe mostrar al menos un rostro claramente",
      "Evita contenido inapropiado"
    ],
    timeLeft: "5 días",
    participants: 18,
    submissions: 12,
    prize: "$300 + Premium Account",
    difficulty: "Principiante",
    category: "Portrait",
    status: "active",
    startDate: "2024-11-05",
    endDate: "2024-11-20",
    examples: [
      "/api/placeholder/300/200",
      "/api/placeholder/300/200",
      "/api/placeholder/300/200"
    ]
  },
  {
    id: 3,
    title: "Arquitectura Imposible",
    description: "Diseña estructuras que desafíen la física",
    rules: [
      "Inspirate en M.C. Escher y arquitectura surreal",
      "Juega con la perspectiva y geometría",
      "Debe ser arquitectónicamente imposible en la realidad",
      "Mantén coherencia visual en el diseño"
    ],
    timeLeft: "1 día",
    participants: 31,
    submissions: 23,
    prize: "$700 + Premium Account",
    difficulty: "Avanzado",
    category: "Architecture",
    status: "active",
    startDate: "2024-11-08",
    endDate: "2024-11-12",
    examples: [
      "/api/placeholder/300/200",
      "/api/placeholder/300/200",
      "/api/placeholder/300/200"
    ]
  },
  {
    id: 4,
    title: "Criaturas Fantásticas",
    description: "Crea seres mitológicos y criaturas de fantasía",
    rules: [
      "Diseña criaturas originales o reinterpreta clásicas",
      "Incluye detalles de anatomía y características únicas",
      "Considera el entorno donde viviría la criatura",
      "Mantén coherencia en el estilo artístico"
    ],
    timeLeft: "Finalizado",
    participants: 45,
    submissions: 38,
    prize: "$400 + Premium Account",
    difficulty: "Intermedio",
    category: "Fantasy",
    status: "finished",
    startDate: "2024-10-15",
    endDate: "2024-10-31",
    examples: [
      "/api/placeholder/300/200",
      "/api/placeholder/300/200",
      "/api/placeholder/300/200"
    ]
  }
]

// Prompt suggestions for different categories
export const promptSuggestions = {
  "Sci-Fi": [
    "Una ciudad flotante en las nubes de Júpiter con torres de cristal",
    "Bosque alienígena con árboles holográficos bajo dos soles",
    "Estación espacial gigante orbitando un agujero negro",
    "Paisaje marciano con colonias subterráneas iluminadas",
    "Océano de mercurio líquido con islas tecnológicas flotantes"
  ],
  "Portrait": [
    "Retrato cyberpunk de una hacker con implantes neón",
    "Guerrera élfica con armadura de hojas y flores",
    "Científico steampunk con gafas de engranajes",
    "Mago espacial con túnica hecha de estrellas",
    "Robot humanoide con expresión melancólica"
  ],
  "Architecture": [
    "Biblioteca infinita con escaleras que se conectan en imposibles direcciones",
    "Casa que se dobla sobre sí misma como una cinta de Möbius",
    "Torre que crece hacia abajo desde las nubes",
    "Puente que conecta dos realidades diferentes",
    "Catedral hecha completamente de agua cristalizada"
  ],
  "Fantasy": [
    "Dragón de cristal durmiendo en una cueva de gemas",
    "Fénix renaciendo de cenizas de flores",
    "Kraken mecánico emergiendo de un océano de aceite",
    "Unicornio galáctico con crin de nebulosa",
    "Grifo con alas de mariposa gigantes multicolores"
  ],
  "Abstract": [
    "Sinfonía visual de colores que representan emociones",
    "Fractales que forman rostros humanos",
    "Paisaje líquido donde la gravedad fluye hacia arriba",
    "Geometría orgánica que respira y pulsa",
    "Explosión de luz que crea nuevas dimensiones"
  ]
}

// Challenge difficulties and their characteristics
export const difficultyLevels = {
  "Principiante": {
    color: "success",
    description: "Ideal para comenzar",
    requirements: ["Prompt básico", "Estilo libre", "Sin restricciones técnicas"]
  },
  "Intermedio": {
    color: "warning", 
    description: "Requiere creatividad",
    requirements: ["Prompt detallado", "Estilo específico", "Composición cuidada"]
  },
  "Avanzado": {
    color: "error",
    description: "Para expertos",
    requirements: ["Prompt complejo", "Técnica avanzada", "Narrativa visual"]
  }
}