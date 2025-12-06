import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Box
} from '@mui/material'

// Simple test component
function TestHome() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        ¡Bienvenido a GenFlow!
      </Typography>
      <Typography variant="body1">
        La aplicación está funcionando correctamente.
      </Typography>
    </Container>
  )
}

function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar position="sticky">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              GenFlow - Test
            </Typography>
          </Toolbar>
        </AppBar>
        
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<TestHome />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  )
}

export default App