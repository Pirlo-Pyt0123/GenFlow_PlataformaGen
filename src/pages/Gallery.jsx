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
  CardActions,
  Button,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Tabs,
  Tab,
  Menu,
  MenuItem,
  Fab
} from '@mui/material'
import {
  Search,
  FilterList,
  Favorite,
  FavoriteBorder,
  Share,
  Download,
  MoreVert,
  TrendingUp,
  NewReleases,
  Star,
  Add
} from '@mui/icons-material'
import { FaHeart, FaEye, FaTrophy } from 'react-icons/fa'

const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTab, setSelectedTab] = useState(0)
  const [selectedImage, setSelectedImage] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [likedImages, setLikedImages] = useState(new Set())

  // Mock gallery data
  const galleryImages = [
    {
      id: 1,
      title: "Ciudad Cyberpunk Flotante",
      prompt: "Futuristic cyberpunk city floating in space with neon lights",
      imageUrl: "/api/placeholder/400/300",
      author: "Alex Chen",
      authorAvatar: "/api/placeholder/40/40",
      likes: 234,
      views: 1200,
      challenge: "Paisajes Futuristas",
      category: "Sci-Fi",
      isWinner: true,
      createdAt: "2 horas"
    },
    {
      id: 2,
      title: "Bosque Alienígena",
      prompt: "Alien forest with bioluminescent trees and floating islands",
      imageUrl: "/api/placeholder/400/300",
      author: "Maria González",
      authorAvatar: "/api/placeholder/40/40",
      likes: 187,
      views: 890,
      challenge: "Paisajes Futuristas",
      category: "Fantasy",
      isWinner: false,
      createdAt: "4 horas"
    },
    {
      id: 3,
      title: "Retrato Steampunk",
      prompt: "Victorian steampunk portrait with mechanical elements",
      imageUrl: "/api/placeholder/400/300",
      author: "John Smith",
      authorAvatar: "/api/placeholder/40/40",
      likes: 156,
      views: 645,
      challenge: "Retratos Artísticos",
      category: "Portrait",
      isWinner: false,
      createdAt: "6 horas"
    },
    {
      id: 4,
      title: "Arquitectura Imposible",
      prompt: "MC Escher inspired impossible architecture with gravity defying structures",
      imageUrl: "/api/placeholder/400/300",
      author: "Sarah Wilson",
      authorAvatar: "/api/placeholder/40/40",
      likes: 298,
      views: 1456,
      challenge: "Arquitectura Imposible",
      category: "Architecture",
      isWinner: true,
      createdAt: "8 horas"
    },
    {
      id: 5,
      title: "Océano de Cristal",
      prompt: "Crystal ocean with geometric waves under aurora sky",
      imageUrl: "/api/placeholder/400/300",
      author: "David Kim",
      authorAvatar: "/api/placeholder/40/40",
      likes: 201,
      views: 987,
      challenge: "Paisajes Futuristas",
      category: "Abstract",
      isWinner: false,
      createdAt: "1 día"
    },
    {
      id: 6,
      title: "Dragón Mecánico",
      prompt: "Mechanical dragon with steam and gears in industrial setting",
      imageUrl: "/api/placeholder/400/300",
      author: "Emily Brown",
      authorAvatar: "/api/placeholder/40/40",
      likes: 342,
      views: 2100,
      challenge: "Criaturas Fantásticas",
      category: "Fantasy",
      isWinner: false,
      createdAt: "1 día"
    }
  ]

  const categories = ["Todos", "Sci-Fi", "Fantasy", "Portrait", "Architecture", "Abstract"]
  
  const filteredImages = galleryImages.filter(img => {
    const matchesSearch = img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         img.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         img.author.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (selectedTab === 0) return matchesSearch // Todos
    if (selectedTab === 1) return matchesSearch && img.isWinner // Ganadores
    if (selectedTab === 2) return matchesSearch // Trending (por ahora igual que todos)
    if (selectedTab === 3) return matchesSearch // Recientes (por ahora igual que todos)
    
    return matchesSearch
  })

  const handleImageClick = (image) => {
    setSelectedImage(image)
    setDialogOpen(true)
  }

  const handleLike = (imageId, event) => {
    event.stopPropagation()
    const newLiked = new Set(likedImages)
    if (newLiked.has(imageId)) {
      newLiked.delete(imageId)
    } else {
      newLiked.add(imageId)
    }
    setLikedImages(newLiked)
  }

  const handleMenuClick = (event, image) => {
    event.stopPropagation()
    setAnchorEl(event.currentTarget)
    setSelectedImage(image)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleShare = () => {
    if (selectedImage) {
      navigator.clipboard.writeText(`Check out "${selectedImage.title}" on GenFlow!`)
      alert('Link copiado al portapapeles')
    }
    handleMenuClose()
  }

  const handleDownload = () => {
    if (selectedImage) {
      // En una app real, aquí triggearías la descarga
      console.log('Downloading:', selectedImage.title)
      alert('Descarga iniciada')
    }
    handleMenuClose()
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Galería de Creaciones
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Descubre las increíbles creaciones de nuestra comunidad
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Buscar por título, prompt o autor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton>
                  <FilterList />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 3 }}
        />

        <Tabs
          value={selectedTab}
          onChange={(e, newValue) => setSelectedTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab icon={<TrendingUp />} label="Todos" />
          <Tab icon={<Star />} label="Ganadores" />
          <Tab icon={<TrendingUp />} label="Trending" />
          <Tab icon={<NewReleases />} label="Recientes" />
        </Tabs>
      </Box>

      {/* Gallery Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {filteredImages.map((image) => (
          <Grid item xs={12} sm={6} md={4} key={image.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}
              onClick={() => handleImageClick(image)}
            >
              <Box sx={{ position: 'relative' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={image.imageUrl}
                  alt={image.title}
                />
                {image.isWinner && (
                  <Chip
                    icon={<FaTrophy />}
                    label="Ganador"
                    color="warning"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 8,
                      left: 8
                    }}
                  />
                )}
                <IconButton
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
                  }}
                  onClick={(e) => handleMenuClick(e, image)}
                >
                  <MoreVert />
                </IconButton>
              </Box>

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h3" gutterBottom noWrap>
                  {image.title}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  sx={{ 
                    mb: 2,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {image.prompt}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar 
                    src={image.authorAvatar} 
                    alt={image.author}
                    sx={{ width: 24, height: 24, mr: 1 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {image.author}
                  </Typography>
                </Box>

                <Chip 
                  label={image.challenge} 
                  size="small" 
                  color="primary" 
                  variant="outlined"
                  sx={{ fontSize: '0.7rem' }}
                />
              </CardContent>

              <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton
                      size="small"
                      onClick={(e) => handleLike(image.id, e)}
                      color={likedImages.has(image.id) ? "error" : "default"}
                    >
                      {likedImages.has(image.id) ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                    <Typography variant="caption">
                      {image.likes + (likedImages.has(image.id) ? 1 : 0)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <FaEye size={16} color="#666" />
                    <Typography variant="caption" sx={{ ml: 0.5 }}>
                      {image.views}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="caption" color="text.secondary">
                  {image.createdAt}
                </Typography>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* No results */}
      {filteredImages.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No se encontraron imágenes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Prueba con diferentes términos de búsqueda
          </Typography>
        </Box>
      )}

      {/* Image Detail Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedImage && (
          <>
            <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar src={selectedImage.authorAvatar} alt={selectedImage.author} />
              <Box>
                <Typography variant="h6">{selectedImage.title}</Typography>
                <Typography variant="caption" color="text.secondary">
                  por {selectedImage.author} • {selectedImage.createdAt}
                </Typography>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <CardMedia
                component="img"
                image={selectedImage.imageUrl}
                alt={selectedImage.title}
                sx={{ 
                  borderRadius: 2, 
                  mb: 3,
                  maxHeight: 400,
                  objectFit: 'contain'
                }}
              />
              
              <Typography variant="body1" gutterBottom>
                <strong>Prompt:</strong> {selectedImage.prompt}
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip label={selectedImage.category} size="small" />
                <Chip label={selectedImage.challenge} size="small" color="primary" />
                {selectedImage.isWinner && (
                  <Chip icon={<FaTrophy />} label="Ganador" size="small" color="warning" />
                )}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <FaHeart color="#e91e63" style={{ marginRight: '4px' }} />
                  <Typography variant="body2">{selectedImage.likes} likes</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <FaEye color="#666" style={{ marginRight: '4px' }} />
                  <Typography variant="body2">{selectedImage.views} views</Typography>
                </Box>
              </Box>
            </DialogContent>
            
            <DialogActions>
              <Button startIcon={<Share />} onClick={handleShare}>
                Compartir
              </Button>
              <Button startIcon={<Download />} onClick={handleDownload}>
                Descargar
              </Button>
              <Button 
                variant="contained"
                startIcon={likedImages.has(selectedImage.id) ? <Favorite /> : <FavoriteBorder />}
                onClick={(e) => handleLike(selectedImage.id, e)}
                color={likedImages.has(selectedImage.id) ? "error" : "primary"}
              >
                {likedImages.has(selectedImage.id) ? 'Liked' : 'Like'}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleShare}>
          <Share sx={{ mr: 1 }} />
          Compartir
        </MenuItem>
        <MenuItem onClick={handleDownload}>
          <Download sx={{ mr: 1 }} />
          Descargar
        </MenuItem>
      </Menu>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16
        }}
        component={RouterLink}
        to="/challenge"
      >
        <Add />
      </Fab>
    </Container>
  )
}

export default Gallery