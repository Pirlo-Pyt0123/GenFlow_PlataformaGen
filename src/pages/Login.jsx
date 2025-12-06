import React, { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  Container,
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  Link,
  Divider,
  Alert,
  IconButton,
  InputAdornment,
  Tabs,
  Tab
} from '@mui/material'
import {
  Visibility,
  VisibilityOff,
  Google,
  GitHub
} from '@mui/icons-material'
import { FaDiscord } from 'react-icons/fa'

const Login = () => {
  const [tabValue, setTabValue] = useState(0)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const navigate = useNavigate()
  
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors, isSubmitting: isLoginSubmitting }
  } = useForm()

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors, isSubmitting: isSignupSubmitting },
    watch
  } = useForm()

  const password = watch('password')

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue)
    setLoginError('')
  }

  const onLoginSubmit = async (data) => {
    try {
      setLoginError('')
      // Simular llamada de API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock login success
      console.log('Login data:', data)
      
      // En una app real, aquí verificarías las credenciales
      if (data.email === 'demo@genflow.com' && data.password === 'demo123') {
        // Simular login exitoso
        localStorage.setItem('user', JSON.stringify({ 
          email: data.email, 
          name: 'Usuario Demo' 
        }))
        navigate('/')
      } else {
        setLoginError('Credenciales incorrectas. Usa demo@genflow.com / demo123')
      }
    } catch (error) {
      setLoginError('Error al iniciar sesión. Inténtalo de nuevo.')
    }
  }

  const onSignupSubmit = async (data) => {
    try {
      setLoginError('')
      // Simular llamada de API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      console.log('Signup data:', data)
      
      // Simular registro exitoso
      localStorage.setItem('user', JSON.stringify({ 
        email: data.email, 
        name: data.name 
      }))
      navigate('/')
    } catch (error) {
      setLoginError('Error al crear cuenta. Inténtalo de nuevo.')
    }
  }

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`)
    setLoginError(`Login con ${provider} - Próximamente disponible`)
  }

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          marginBottom: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography component="h1" variant="h4" gutterBottom>
              Bienvenido a GenFlow
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Únete a la comunidad de creadores con IA
            </Typography>
          </Box>

          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            centered
            sx={{ mb: 3 }}
          >
            <Tab label="Iniciar Sesión" />
            <Tab label="Registrarse" />
          </Tabs>

          {loginError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {loginError}
            </Alert>
          )}

          {/* Login Tab */}
          {tabValue === 0 && (
            <Box component="form" onSubmit={handleLoginSubmit(onLoginSubmit)}>
              <TextField
                margin="normal"
                fullWidth
                label="Email"
                type="email"
                autoComplete="email"
                autoFocus
                {...registerLogin('email', {
                  required: 'Email es requerido',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Email inválido'
                  }
                })}
                error={!!loginErrors.email}
                helperText={loginErrors.email?.message}
              />
              
              <TextField
                margin="normal"
                fullWidth
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                {...registerLogin('password', {
                  required: 'Contraseña es requerida',
                  minLength: {
                    value: 6,
                    message: 'Mínimo 6 caracteres'
                  }
                })}
                error={!!loginErrors.password}
                helperText={loginErrors.password?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={isLoginSubmitting}
                sx={{ mt: 3, mb: 2 }}
              >
                {isLoginSubmitting ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Button>

              <Box sx={{ textAlign: 'center' }}>
                <Link component={RouterLink} to="/forgot-password" variant="body2">
                  ¿Olvidaste tu contraseña?
                </Link>
              </Box>
            </Box>
          )}

          {/* Signup Tab */}
          {tabValue === 1 && (
            <Box component="form" onSubmit={handleSignupSubmit(onSignupSubmit)}>
              <TextField
                margin="normal"
                fullWidth
                label="Nombre completo"
                autoComplete="name"
                autoFocus
                {...registerSignup('name', {
                  required: 'Nombre es requerido',
                  minLength: {
                    value: 2,
                    message: 'Mínimo 2 caracteres'
                  }
                })}
                error={!!signupErrors.name}
                helperText={signupErrors.name?.message}
              />

              <TextField
                margin="normal"
                fullWidth
                label="Email"
                type="email"
                autoComplete="email"
                {...registerSignup('email', {
                  required: 'Email es requerido',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Email inválido'
                  }
                })}
                error={!!signupErrors.email}
                helperText={signupErrors.email?.message}
              />
              
              <TextField
                margin="normal"
                fullWidth
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                {...registerSignup('password', {
                  required: 'Contraseña es requerida',
                  minLength: {
                    value: 6,
                    message: 'Mínimo 6 caracteres'
                  }
                })}
                error={!!signupErrors.password}
                helperText={signupErrors.password?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                margin="normal"
                fullWidth
                label="Confirmar contraseña"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                {...registerSignup('confirmPassword', {
                  required: 'Confirma tu contraseña',
                  validate: value =>
                    value === password || 'Las contraseñas no coinciden'
                })}
                error={!!signupErrors.confirmPassword}
                helperText={signupErrors.confirmPassword?.message}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={isSignupSubmitting}
                sx={{ mt: 3, mb: 2 }}
              >
                {isSignupSubmitting ? 'Creando cuenta...' : 'Crear Cuenta'}
              </Button>
            </Box>
          )}

          <Divider sx={{ my: 3 }}>
            <Typography variant="body2" color="text.secondary">
              O continúa con
            </Typography>
          </Divider>

          {/* Social Login */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Google />}
              onClick={() => handleSocialLogin('Google')}
            >
              Google
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<GitHub />}
              onClick={() => handleSocialLogin('GitHub')}
            >
              GitHub
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FaDiscord />}
              onClick={() => handleSocialLogin('Discord')}
            >
              Discord
            </Button>
          </Box>

          {/* Demo credentials */}
          <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
            <Typography variant="caption" color="info.contrastText">
              <strong>Demo:</strong> demo@genflow.com / demo123
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}

export default Login