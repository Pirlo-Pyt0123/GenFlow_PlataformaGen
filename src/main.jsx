import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import './index.css'
import App from './App.jsx'

// TEMA DARK MODERNO Y PROFESIONAL 🔥
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00D4FF', // Cyan brillante
      light: '#4DE3FF',
      dark: '#0099CC',
      contrastText: '#000000'
    },
    secondary: {
      main: '#FF6B35', // Naranja vibrante
      light: '#FF8A65',
      dark: '#E64A19',
      contrastText: '#ffffff'
    },
    background: {
      default: '#0F0F0F', // Negro profundo
      paper: '#1A1A1A', // Gris muy oscuro para cards
    },
    surface: {
      main: '#252525', // Superficie intermedia
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B3B3B3',
    },
    success: {
      main: '#00E676', // Verde brillante
    },
    warning: {
      main: '#FFD700', // Dorado
    },
    error: {
      main: '#FF5252', // Rojo vibrante
    },
    info: {
      main: '#00D4FF',
    }
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3.5rem',
      background: 'linear-gradient(45deg, #00D4FF 30%, #FF6B35 90%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      lineHeight: 1.2,
    },
    h2: {
      fontWeight: 600,
      fontSize: '2.5rem',
      color: '#FFFFFF',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2rem',
      color: '#FFFFFF',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      color: '#FFFFFF',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.25rem',
      color: '#FFFFFF',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1.1rem',
      color: '#FFFFFF',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    }
  },
  shape: {
    borderRadius: 16, // Bordes más redondeados
  },
  shadows: [
    'none',
    '0px 2px 8px rgba(0, 212, 255, 0.15)',
    '0px 4px 16px rgba(0, 212, 255, 0.2)',
    '0px 8px 24px rgba(0, 212, 255, 0.25)',
    '0px 12px 32px rgba(0, 212, 255, 0.3)',
    '0px 16px 40px rgba(0, 212, 255, 0.35)',
    '0px 20px 48px rgba(0, 212, 255, 0.4)',
    // ... más sombras con glow effect
    ...Array(17).fill('0px 24px 56px rgba(0, 212, 255, 0.5)')
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: 'linear-gradient(135deg, #0F0F0F 0%, #1A1A1A 50%, #0F0F0F 100%)',
          backgroundAttachment: 'fixed',
        },
        '*::-webkit-scrollbar': {
          width: '8px',
        },
        '*::-webkit-scrollbar-track': {
          background: '#1A1A1A',
        },
        '*::-webkit-scrollbar-thumb': {
          background: 'linear-gradient(45deg, #00D4FF, #FF6B35)',
          borderRadius: '4px',
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(145deg, #1A1A1A 0%, #252525 100%)',
          border: '1px solid rgba(0, 212, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0px 12px 32px rgba(0, 212, 255, 0.3)',
            border: '1px solid rgba(0, 212, 255, 0.3)',
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          padding: '12px 24px',
          fontSize: '1rem',
          fontWeight: 600,
          textTransform: 'none',
          transition: 'all 0.3s ease-in-out',
        },
        contained: {
          background: 'linear-gradient(45deg, #00D4FF 30%, #0099CC 90%)',
          boxShadow: '0 4px 16px rgba(0, 212, 255, 0.3)',
          '&:hover': {
            background: 'linear-gradient(45deg, #4DE3FF 30%, #00D4FF 90%)',
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(0, 212, 255, 0.4)',
          }
        },
        outlined: {
          border: '2px solid #00D4FF',
          color: '#00D4FF',
          '&:hover': {
            background: 'rgba(0, 212, 255, 0.1)',
            border: '2px solid #4DE3FF',
            transform: 'translateY(-2px)',
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(26, 26, 26, 0.8)',
            borderRadius: '12px',
            '& fieldset': {
              borderColor: 'rgba(0, 212, 255, 0.3)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(0, 212, 255, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#00D4FF',
              boxShadow: '0 0 12px rgba(0, 212, 255, 0.3)',
            }
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          fontWeight: 500,
        },
        colorPrimary: {
          background: 'linear-gradient(45deg, #00D4FF 30%, #0099CC 90%)',
          color: '#000000',
        }
      }
    }
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
