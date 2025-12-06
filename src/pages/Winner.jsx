import React, { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Avatar,
  Tabs,
  Tab,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material'
import {
  EmojiEvents,
  Star,
  TrendingUp,
  CalendarToday,
  People,
  PhotoLibrary
} from '@mui/icons-material'
import { FaTrophy, FaMedal, FaCrown, FaGift } from 'react-icons/fa'

const Winner = () => {
  const [selectedTab, setSelectedTab] = useState(0)

  // Mock winners data
  const currentWinners = [
    {
      id: 1,
      rank: 1,
      title: "Ciudad Cyberpunk Flotante",
      prompt: "Futuristic cyberpunk city floating in space with neon lights and holographic advertisements",
      imageUrl: "/api/placeholder/400/300",
      author: "Alex Chen",
      authorAvatar: "/api/placeholder/50/50",
      challenge: "Paisajes Futuristas",
      votes: 342,
      prize: "$500",
      completedAt: "2024-11-10"
    },
    {
      id: 2,
      rank: 2,
      title: "Arquitectura Imposible",
      prompt: "MC Escher inspired impossible architecture with gravity defying structures",
      imageUrl: "/api/placeholder/400/300",
      author: "Sarah Wilson",
      authorAvatar: "/api/placeholder/50/50",
      challenge: "Arquitectura Imposible",
      votes: 298,
      prize: "$300",
      completedAt: "2024-11-08"
    },
    {
      id: 3,
      rank: 3,
      title: "Dragón Mecánico",
      prompt: "Mechanical dragon with steam and gears in industrial steampunk setting",
      imageUrl: "/api/placeholder/400/300",
      author: "Emily Brown",
      authorAvatar: "/api/placeholder/50/50",
      challenge: "Criaturas Fantásticas",
      votes: 267,
      prize: "$200",
      completedAt: "2024-11-06"
    }
  ]

  const pastWinners = [
    {
      month: "Octubre 2024",
      challenges: [
        {
          challenge: "Retratos Futuristas",
          winner: "Maria González",
          title: "Androide Contemplativo",
          votes: 445
        },
        {
          challenge: "Paisajes Alienígenas",
          winner: "David Kim",
          title: "Océano de Cristal",
          votes: 389
        }
      ]
    },
    {
      month: "Septiembre 2024",
      challenges: [
        {
          challenge: "Arte Abstracto",
          winner: "John Smith",
          title: "Fractales Dimensionales",
          votes: 356
        },
        {
          challenge: "Animales Fantásticos",
          winner: "Lisa Wang",
          title: "Fénix de Cristal",
          votes: 423
        }
      ]
    }
  ]

  const topCreators = [
    {
      rank: 1,
      name: "Alex Chen",
      avatar: "/api/placeholder/60/60",
      wins: 8,
      totalVotes: 2456,
      specialty: "Sci-Fi & Cyberpunk"
    },
    {
      rank: 2,
      name: "Sarah Wilson",
      avatar: "/api/placeholder/60/60",
      wins: 6,
      totalVotes: 2103,
      specialty: "Arquitectura Surreal"
    },
    {
      rank: 3,
      name: "Maria González",
      avatar: "/api/placeholder/60/60",
      wins: 5,
      totalVotes: 1987,
      specialty: "Retratos & Personajes"
    },
    {
      rank: 4,
      name: "David Kim",
      avatar: "/api/placeholder/60/60",
      wins: 4,
      totalVotes: 1765,
      specialty: "Paisajes Fantásticos"
    },
    {
      rank: 5,
      name: "Emily Brown",
      avatar: "/api/placeholder/60/60",
      wins: 4,
      totalVotes: 1632,
      specialty: "Steampunk & Mecánico"
    }
  ]

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1: return <FaTrophy color="#FFD700" size={24} />
      case 2: return <FaMedal color="#C0C0C0" size={24} />
      case 3: return <FaMedal color="#CD7F32" size={24} />
      default: return <Star color="primary" />
    }
  }

  const getRankColor = (rank) => {
    switch(rank) {
      case 1: return "#FFD700"
      case 2: return "#C0C0C0"
      case 3: return "#CD7F32"
      default: return "primary"
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <FaCrown size={60} color="#FFD700" style={{ marginBottom: '16px' }} />
        <Typography variant="h2" component="h1" gutterBottom>
          Salón de la Fama
        </Typography>
        <Typography variant="h5" color="text.secondary">
          Celebramos a nuestros mejores creadores y sus obras maestras
        </Typography>
      </Box>

      {/* Tabs */}
      <Tabs
        value={selectedTab}
        onChange={(e, newValue) => setSelectedTab(newValue)}
        centered
        sx={{ mb: 4 }}
      >
        <Tab icon={<EmojiEvents />} label="Ganadores Actuales" />
        <Tab icon={<CalendarToday />} label="Historial" />
        <Tab icon={<People />} label="Top Creadores" />
      </Tabs>

      {/* Current Winners Tab */}
      {selectedTab === 0 && (
        <Box>
          <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
            🏆 Ganadores de Noviembre 2024
          </Typography>
          
          <Grid container spacing={4}>
            {currentWinners.map((winner) => (
              <Grid item xs={12} md={6} lg={4} key={winner.id}>
                <Card 
                  sx={{ 
                    height: '100%',
                    position: 'relative',
                    border: winner.rank === 1 ? '3px solid #FFD700' : 
                           winner.rank === 2 ? '3px solid #C0C0C0' :
                           winner.rank === 3 ? '3px solid #CD7F32' : 'none'
                  }}
                >
                  {/* Rank Badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -10,
                      left: -10,
                      zIndex: 10,
                      bgcolor: getRankColor(winner.rank),
                      color: 'white',
                      borderRadius: '50%',
                      width: 50,
                      height: 50,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '1.2rem'
                    }}
                  >
                    #{winner.rank}
                  </Box>

                  <CardMedia
                    component="img"
                    height="200"
                    image={winner.imageUrl}
                    alt={winner.title}
                  />
                  
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      {getRankIcon(winner.rank)}
                      <Typography variant="h6" sx={{ ml: 1, flexGrow: 1 }}>
                        {winner.title}
                      </Typography>
                    </Box>
                    
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      sx={{ mb: 2 }}
                    >
                      {winner.prompt}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar 
                        src={winner.authorAvatar} 
                        alt={winner.author}
                        sx={{ width: 32, height: 32, mr: 1 }}
                      />
                      <Typography variant="subtitle2">
                        {winner.author}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      <Chip 
                        label={winner.challenge} 
                        size="small" 
                        color="primary"
                      />
                      <Chip 
                        label={`${winner.votes} votos`} 
                        size="small" 
                        variant="outlined"
                      />
                    </Box>

                    <Box 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        bgcolor: 'success.light',
                        color: 'success.contrastText',
                        py: 1,
                        borderRadius: 1
                      }}
                    >
                      <FaGift style={{ marginRight: '8px' }} />
                      <Typography variant="subtitle1" fontWeight="bold">
                        Premio: {winner.prize}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button 
              variant="contained" 
              size="large"
              component={RouterLink}
              to="/challenge"
              startIcon={<TrendingUp />}
            >
              ¡Participa en el Próximo Challenge!
            </Button>
          </Box>
        </Box>
      )}

      {/* History Tab */}
      {selectedTab === 1 && (
        <Box>
          <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
            📅 Historial de Ganadores
          </Typography>
          
          {pastWinners.map((period, index) => (
            <Paper key={index} sx={{ p: 3, mb: 3 }}>
              <Typography variant="h5" gutterBottom color="primary">
                {period.month}
              </Typography>
              <Grid container spacing={2}>
                {period.challenges.map((challenge, idx) => (
                  <Grid item xs={12} md={6} key={idx}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle1" gutterBottom>
                          {challenge.challenge}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <FaTrophy color="#FFD700" size={16} />
                          <Typography variant="body2" sx={{ ml: 1 }}>
                            {challenge.winner}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          "{challenge.title}"
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {challenge.votes} votos
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          ))}
        </Box>
      )}

      {/* Top Creators Tab */}
      {selectedTab === 2 && (
        <Box>
          <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
            🌟 Top Creadores de Todos los Tiempos
          </Typography>
          
          <Grid container spacing={3}>
            {topCreators.map((creator) => (
              <Grid item xs={12} md={6} lg={4} key={creator.rank}>
                <Card 
                  sx={{ 
                    height: '100%',
                    ...(creator.rank <= 3 && {
                      border: `2px solid ${getRankColor(creator.rank)}`,
                      boxShadow: 3
                    })
                  }}
                >
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                      <Avatar
                        src={creator.avatar}
                        alt={creator.name}
                        sx={{ 
                          width: 80, 
                          height: 80, 
                          mx: 'auto',
                          mb: 1
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: -5,
                          right: -5,
                          bgcolor: getRankColor(creator.rank),
                          color: 'white',
                          borderRadius: '50%',
                          width: 30,
                          height: 30,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.8rem',
                          fontWeight: 'bold'
                        }}
                      >
                        #{creator.rank}
                      </Box>
                    </Box>

                    <Typography variant="h6" gutterBottom>
                      {creator.name}
                    </Typography>
                    
                    <Chip 
                      label={creator.specialty} 
                      size="small" 
                      color="primary"
                      sx={{ mb: 2 }}
                    />

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" color="primary">
                          {creator.wins}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Victorias
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" color="primary">
                          {creator.totalVotes.toLocaleString()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Votos Totales
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  )
}

export default Winner