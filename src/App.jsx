import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Container, 
  Box, 
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Grid
} from '@mui/material'
import { 
  Menu as MenuIcon,
  Home as HomeIcon,
  Login as LoginIcon,
  PhotoLibrary,
  EmojiEvents,
  AccountCircle,
  EmojiFlags as ChallengeIcon,
  Logout
} from '@mui/icons-material'

// Import pages
import Home from './pages/Home'
import Login from './pages/Login'
import Challenge from './pages/Challenge'
import Gallery from './pages/Gallery'
import Winner from './pages/Winner'

// Navigation component
function Navigation() {
  const [anchorEl, setAnchorEl] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  const navigate = useNavigate()

  // Mock user state - in real app this would come from context/zustand
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    setAnchorEl(null)
    navigate('/')
  }

  const handleMobileMenuToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const menuItems = [
    { text: 'Inicio', icon: <HomeIcon />, path: '/' },
    { text: 'Challenges', icon: <ChallengeIcon />, path: '/challenge' },
    { text: 'Galería', icon: <PhotoLibrary />, path: '/gallery' },
    { text: 'Ganadores', icon: <EmojiEvents />, path: '/winner' },
  ]

  const drawer = (
    <Box sx={{ width: 250 }} onClick={() => setMobileOpen(false)}>
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="h6" color="primary" fontWeight="bold">
          GenFlow
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.text}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider />
      {!user && (
        <List>
          <ListItem button component={Link} to="/login">
            <ListItemIcon><LoginIcon /></ListItemIcon>
            <ListItemText primary="Iniciar Sesión" />
          </ListItem>
        </List>
      )}
    </Box>
  )

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{ 
          background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(15, 15, 15, 0.95) 100%)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.1)'
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleMobileMenuToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: 'inherit',
              fontWeight: 800,
              background: 'linear-gradient(45deg, #00D4FF 30%, #FF6B35 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: '1.5rem'
            }}
          >
            GenFlow
          </Typography>

          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
              {menuItems.map((item) => (
                <Button
                  key={item.text}
                  color="inherit"
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  variant={location.pathname === item.path ? 'contained' : 'text'}
                  sx={{ 
                    color: location.pathname === item.path ? '#000000' : '#FFFFFF',
                    background: location.pathname === item.path ? 
                      'linear-gradient(45deg, #00D4FF 30%, #0099CC 90%)' : 
                      'transparent',
                    borderRadius: '12px',
                    fontWeight: 600,
                    px: 2,
                    py: 1,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: location.pathname === item.path ?
                        'linear-gradient(45deg, #4DE3FF 30%, #00D4FF 90%)' :
                        'rgba(0, 212, 255, 0.1)',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  {item.text}
                </Button>
              ))}
            </Box>
          )}

          {user ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
                Hola, {user.name}
              </Typography>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="primary-search-account-menu"
                aria-haspopup="true"
                onClick={handleProfileMenuOpen}
                color="inherit"
                sx={{ 
                  '&:hover': {
                    background: 'rgba(0, 212, 255, 0.1)'
                  }
                }}
              >
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32,
                    background: 'linear-gradient(45deg, #00D4FF 30%, #FF6B35 90%)',
                    fontWeight: 600
                  }}
                >
                  {user.name?.charAt(0)}
                </Avatar>
              </IconButton>
            </Box>
          ) : (
            !isMobile && (
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                startIcon={<LoginIcon />}
                variant="outlined"
                sx={{ 
                  borderColor: '#00D4FF', 
                  color: '#00D4FF',
                  borderRadius: '12px',
                  fontWeight: 600,
                  px: 3,
                  py: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#4DE3FF',
                    background: 'rgba(0, 212, 255, 0.1)',
                    transform: 'translateY(-1px)'
                  }
                }}
              >
                Iniciar Sesión
              </Button>
            )
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleMobileMenuToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
        }}
      >
        {drawer}
      </Drawer>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <AccountCircle sx={{ mr: 1 }} />
          Mi Perfil
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 1 }} />
          Cerrar Sesión
        </MenuItem>
      </Menu>
    </>
  )
}

function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navigation />
        
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/challenge" element={<Challenge />} />
            <Route path="/challenge/:id" element={<Challenge />} />
            <Route path="/challenges/:id" element={<Challenge />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/winner" element={<Winner />} />
            {/* 404 Route */}
            <Route path="*" element={
              <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
                <Typography variant="h4" gutterBottom>
                  Página no encontrada
                </Typography>
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  La página que buscas no existe.
                </Typography>
                <Button 
                  variant="contained" 
                  component={Link} 
                  to="/"
                  sx={{ mt: 2 }}
                >
                  Volver al Inicio
                </Button>
              </Container>
            } />
          </Routes>
        </Box>
        
        {/* Footer */}
        <Box 
          component="footer" 
          sx={{ 
            background: 'linear-gradient(145deg, #1A1A1A 0%, #252525 100%)',
            borderTop: '1px solid rgba(0, 212, 255, 0.1)',
            py: 4, 
            mt: 'auto'
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={3} justifyContent="center" alignItems="center">
              <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                <Typography variant="h6" sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #00D4FF 30%, #FF6B35 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  mb: 1
                }}>
                  GenFlow AI
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Plataforma de generación de imágenes con IA de vanguardia
                </Typography>
              </Grid>
              <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
                <Typography variant="body2" color="text.secondary">
                  © 2024 GenFlow. Todos los derechos reservados.
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Hecho con ❤️ usando React, Material UI, ComfyUI y Vite
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>
    </Router>
  )
}

export default App
