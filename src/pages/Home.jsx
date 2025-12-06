import React from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Stack,
  Avatar,
  LinearProgress,
  Paper
} from '@mui/material'
import {
  PlayArrow,
  PhotoLibrary,
  EmojiEvents,
  TrendingUp,
  AutoAwesome,
  Speed,
  Security,
  CloudDone
} from '@mui/icons-material'
import { FaRocket, FaPalette, FaUsers, FaStar, FaCrown } from 'react-icons/fa'

const Home = () => {
  const navigate = useNavigate()

  // Mock data para challenges destacados
  const featuredChallenges = [
    {
      id: 1,
      title: "Paisajes Futuristas",
      description: "Crea paisajes épicos de ciencia ficción usando IA generativa",
      participants: 156,
      timeLeft: "2 días",
      prize: "$500",
      difficulty: "Intermedio",
      image: "🌌",
      trending: true,
      submissions: 89
    },
    {
      id: 2,
      title: "Retratos Artísticos",
      description: "Genera retratos únicos con estilos artísticos variados",
      participants: 203,
      timeLeft: "5 días",
      prize: "$300",
      difficulty: "Fácil",
      image: "🎭",
      trending: false,
      submissions: 127
    },
    {
      id: 3,
      title: "Arquitectura Imposible",
      description: "Diseña estructuras arquitectónicas que desafían la física",
      participants: 98,
      timeLeft: "1 día",
      prize: "$750",
      difficulty: "Avanzado",
      image: "🏗️",
      trending: true,
      submissions: 45
    }
  ]

  const topCreators = [
    { name: "Alex Chen", points: 2847, avatar: "🎨", rank: 1 },
    { name: "Sofia Martinez", points: 2156, avatar: "✨", rank: 2 },
    { name: "David Kim", points: 1923, avatar: "🚀", rank: 3 }
  ]

  const platformFeatures = [
    {
      icon: <AutoAwesome sx={{ fontSize: 40 }} />,
      title: "AI de Última Generación",
      description: "Powered by ComfyUI y modelos state-of-the-art como EpicRealism XL"
    },
    {
      icon: <Speed sx={{ fontSize: 40 }} />,
      title: "Generación Rápida",
      description: "Resultados de alta calidad en tiempo real con monitoreo en vivo"
    },
    {
      icon: <Security sx={{ fontSize: 40 }} />,
      title: "100% Seguro",
      description: "Tus creaciones están protegidas y respaldadas automáticamente"
    },
    {
      icon: <CloudDone sx={{ fontSize: 40 }} />,
      title: "Cloud Ready",
      description: "Accede desde cualquier dispositivo, en cualquier momento"
    }
  ]

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 } }}>
      {/* Hero Section */}
      <Box 
        sx={{ 
          textAlign: 'center', 
          mb: 8,
          py: { xs: 4, md: 8 },
          position: 'relative'
        }}
      >
        <Typography 
          variant="h1" 
          component="h1" 
          sx={{ 
            mb: 3,
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
            fontWeight: 800,
            textShadow: '0 0 30px rgba(0, 212, 255, 0.5)'
          }}
          className="float-animation"
        >
          GenFlow AI
        </Typography>
        
        <Typography 
          variant="h4" 
          component="h2" 
          color="text.secondary" 
          sx={{ 
            mb: 4,
            fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
            fontWeight: 300,
            maxWidth: '800px',
            mx: 'auto',
            lineHeight: 1.4
          }}
        >
          Libera tu creatividad con{' '}
          <Box component="span" className="gradient-text" sx={{ fontWeight: 600 }}>
            Inteligencia Artificial
          </Box>
          {' '}de vanguardia. Participa en challenges, compite con otros creadores y gana premios increíbles.
        </Typography>

        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          spacing={2} 
          justifyContent="center"
          sx={{ mb: 6 }}
        >
          <Button
            variant="contained"
            size="large"
            startIcon={<FaRocket />}
            onClick={() => navigate('/challenges/1')}
            sx={{ 
              px: 4, 
              py: 2,
              fontSize: '1.1rem',
              minWidth: 200
            }}
            className="glow-animation"
          >
            Comenzar Ahora
          </Button>
          
          <Button
            variant="outlined"
            size="large"
            startIcon={<PhotoLibrary />}
            onClick={() => navigate('/gallery')}
            sx={{ 
              px: 4, 
              py: 2,
              fontSize: '1.1rem',
              minWidth: 200
            }}
          >
            Ver Galería
          </Button>
        </Stack>

        {/* Stats Row */}
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={6} md={3}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, rgba(0, 212, 255, 0.1) 0%, rgba(255, 107, 53, 0.1) 100%)',
                border: '1px solid rgba(0, 212, 255, 0.2)'
              }}
            >
              <Typography variant="h3" color="primary" sx={{ fontWeight: 700 }}>
                1.2k+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Imágenes Generadas
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} md={3}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, rgba(255, 107, 53, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%)',
                border: '1px solid rgba(255, 107, 53, 0.2)'
              }}
            >
              <Typography variant="h3" color="secondary" sx={{ fontWeight: 700 }}>
                450+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Creadores Activos
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} md={3} className="hide-on-mobile">
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, rgba(0, 230, 118, 0.1) 0%, rgba(255, 215, 0, 0.1) 100%)',
                border: '1px solid rgba(0, 230, 118, 0.2)'
              }}
            >
              <Typography variant="h3" color="success.main" sx={{ fontWeight: 700 }}>
                $15k+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Premios Entregados
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} md={3} className="hide-on-mobile">
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, rgba(255, 215, 0, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%)',
                border: '1px solid rgba(255, 215, 0, 0.2)'
              }}
            >
              <Typography variant="h3" color="warning.main" sx={{ fontWeight: 700 }}>
                24
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Challenges Activos
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Featured Challenges Section */}
      <Box sx={{ mb: 8 }}>
        <Typography 
          variant="h2" 
          component="h2" 
          sx={{ 
            mb: 1,
            fontSize: { xs: '2rem', md: '2.5rem' }
          }}
        >
          🏆 Challenges Destacados
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Participa en los challenges más populares y gana premios increíbles
        </Typography>

        <Grid container spacing={3}>
          {featuredChallenges.map((challenge) => (
            <Grid item xs={12} md={4} key={challenge.id}>
              <Card 
                sx={{ 
                  height: '100%',
                  position: 'relative',
                  overflow: 'visible',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => navigate(`/challenges/${challenge.id}`)}
              >
                {challenge.trending && (
                  <Chip
                    label="TRENDING 🔥"
                    color="secondary"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: -8,
                      right: 16,
                      zIndex: 1,
                      fontWeight: 600
                    }}
                  />
                )}
                
                <CardContent sx={{ pb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Typography sx={{ fontSize: '2rem', mr: 2 }}>
                      {challenge.image}
                    </Typography>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {challenge.title}
                      </Typography>
                      <Chip 
                        label={challenge.difficulty} 
                        size="small" 
                        color={
                          challenge.difficulty === 'Fácil' ? 'success' :
                          challenge.difficulty === 'Intermedio' ? 'warning' : 'error'
                        }
                      />
                    </Box>
                  </Box>

                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ mb: 3, lineHeight: 1.5 }}
                  >
                    {challenge.description}
                  </Typography>

                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Participantes
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        👥 {challenge.participants}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Premio
                      </Typography>
                      <Typography variant="body2" color="success.main" sx={{ fontWeight: 600 }}>
                        💰 {challenge.prize}
                      </Typography>
                    </Grid>
                  </Grid>

                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Progreso: {challenge.submissions} envíos
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ⏰ {challenge.timeLeft}
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={(challenge.submissions / challenge.participants) * 100}
                      sx={{ 
                        height: 6, 
                        borderRadius: 3,
                        backgroundColor: 'rgba(0, 212, 255, 0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(45deg, #00D4FF, #FF6B35)'
                        }
                      }} 
                    />
                  </Box>
                </CardContent>

                <CardActions sx={{ pt: 0, px: 2, pb: 2 }}>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    startIcon={<PlayArrow />}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/challenges/${challenge.id}`)
                    }}
                  >
                    Participar Ahora
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Features Section */}
      <Box sx={{ mb: 8 }}>
        <Typography 
          variant="h2" 
          component="h2" 
          sx={{ 
            mb: 1, 
            textAlign: 'center',
            fontSize: { xs: '2rem', md: '2.5rem' }
          }}
        >
          ⚡ Tecnología de Vanguardia
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary" 
          sx={{ mb: 6, textAlign: 'center', maxWidth: '600px', mx: 'auto' }}
        >
          Potenciado por las mejores herramientas de IA del mercado
        </Typography>

        <Grid container spacing={4}>
          {platformFeatures.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%', 
                  textAlign: 'center',
                  p: 3,
                  background: 'linear-gradient(145deg, #1A1A1A 0%, #252525 100%)',
                  border: '1px solid rgba(0, 212, 255, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    boxShadow: '0 12px 40px rgba(0, 212, 255, 0.2)'
                  }
                }}
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {feature.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Top Creators Section */}
      <Box sx={{ mb: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography 
              variant="h2" 
              component="h2" 
              sx={{ 
                mb: 2,
                fontSize: { xs: '2rem', md: '2.5rem' }
              }}
            >
              👑 Top Creadores
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Los mejores artistas de nuestra comunidad que están redefiniendo la creatividad con IA
            </Typography>
            
            <Stack spacing={2}>
              {topCreators.map((creator) => (
                <Card key={creator.rank} sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar 
                      sx={{ 
                        width: 50, 
                        height: 50, 
                        mr: 2,
                        fontSize: '1.5rem',
                        background: creator.rank === 1 ? 'linear-gradient(45deg, #FFD700, #FFA500)' :
                                   creator.rank === 2 ? 'linear-gradient(45deg, #C0C0C0, #A0A0A0)' :
                                   'linear-gradient(45deg, #CD7F32, #8B4513)'
                      }}
                    >
                      {creator.avatar}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        #{creator.rank} {creator.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {creator.points.toLocaleString()} puntos
                      </Typography>
                    </Box>
                    {creator.rank === 1 && <FaCrown color="#FFD700" size={24} />}
                    {creator.rank === 2 && <FaStar color="#C0C0C0" size={20} />}
                    {creator.rank === 3 && <FaStar color="#CD7F32" size={20} />}
                  </Box>
                </Card>
              ))}
            </Stack>
            
            <Button 
              variant="outlined" 
              fullWidth 
              sx={{ mt: 3 }}
              onClick={() => navigate('/winners')}
            >
              Ver Ranking Completo
            </Button>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card 
              sx={{ 
                p: 4, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, rgba(0, 212, 255, 0.1) 0%, rgba(255, 107, 53, 0.1) 100%)',
                border: '2px solid rgba(0, 212, 255, 0.3)'
              }}
            >
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
                🚀 ¡Únete Hoy!
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Comienza tu viaje creativo y forma parte de la revolución AI. 
                Miles de creadores ya están ganando premios increíbles.
              </Typography>
              <Button 
                variant="contained" 
                size="large" 
                fullWidth
                startIcon={<FaUsers />}
                onClick={() => navigate('/login')}
                sx={{ py: 2 }}
              >
                Crear Cuenta Gratis
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* CTA Section */}
      <Box 
        sx={{ 
          textAlign: 'center', 
          py: 8,
          background: 'linear-gradient(145deg, rgba(0, 212, 255, 0.05) 0%, rgba(255, 107, 53, 0.05) 100%)',
          borderRadius: 4,
          border: '1px solid rgba(0, 212, 255, 0.1)'
        }}
      >
        <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
          ¿Listo para crear algo increíble? 
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4, fontWeight: 300 }}>
          La única limitación es tu imaginación
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          startIcon={<FaPalette />}
          onClick={() => navigate('/challenges/1')}
          sx={{ 
            px: 6, 
            py: 2.5,
            fontSize: '1.2rem',
            fontWeight: 600
          }}
          className="glow-animation"
        >
          Comenzar a Crear
        </Button>
      </Box>
    </Container>
  )
}

export default Home