import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  TextField,
  Alert,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  CircularProgress,
  FormControlLabel,
  Switch,
  Slider
} from '@mui/material'
import {
  Timer,
  People,
  PhotoCamera,
  Send,
  Refresh,
  Download,
  Share,
  Settings
} from '@mui/icons-material'
import { FaMagic, FaLightbulb } from 'react-icons/fa'
import comfyAPI from '../services/comfyAPI'

const Challenge = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState(null)
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [generationStage, setGenerationStage] = useState('')
  const [comfyUIConnected, setComfyUIConnected] = useState(false)
  const [connectionError, setConnectionError] = useState('')
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false)
  
  // Advanced settings using YOUR ComfyUI workflow values
  const [imageSettings, setImageSettings] = useState({
    width: 1024,
    height: 1024,
    steps: 32,
    cfg: 3,
    denoise: 0.99,
    negativePrompt: 'no multiple pieces, no grass, no leaves, no metal, no tree trunks, no cropped wood, no strong blur, no colorful background'
  })

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm()

  // Test ComfyUI connection on component mount
  useEffect(() => {
    const testConnection = async () => {
      try {
        const result = await comfyAPI.testConnection()
        setComfyUIConnected(result.success)
        if (!result.success) {
          setConnectionError(result.message)
        } else {
          setConnectionError('')
        }
      } catch (error) {
        setComfyUIConnected(false)
        setConnectionError('Error de conexión')
      }
    }
    
    testConnection()
  }, [])

  // Mock challenge data
  const challenge = {
    id: 1,
    title: "Paisajes Futuristas",
    description: "Crea paisajes de ciencia ficción increíbles usando IA. Explora mundos alienígenas, ciudades del futuro, y tecnologías avanzadas.",
    rules: [
      "Usa prompts creativos y detallados",
      "La imagen debe ser original (generada durante el challenge)",
      "Mantén un estilo sci-fi o futurista",
      "Resolución mínima: 512x512"
    ],
    timeLeft: "1 día, 14 horas",
    participants: 24,
    submissions: 18,
    prize: "$500 + Premium Account",
    difficulty: "Intermedio",
    examples: [
      "/api/placeholder/300/200",
      "/api/placeholder/300/200",
      "/api/placeholder/300/200"
    ]
  }

  const promptSuggestions = [
    "Una ciudad flotante en las nubes de Júpiter con torres de cristal",
    "Bosque alienígena con árboles holográficos bajo dos soles",
    "Estación espacial gigante orbitando un agujero negro",
    "Paisaje marciano con colonias subterráneas iluminadas",
    "Océano de mercurio líquido con islas tecnológicas flotantes"
  ]

  const handleGenerate = async (data) => {
    if (!comfyUIConnected) {
      alert('ComfyUI no está conectado')
      return
    }

    setIsGenerating(true)
    setGenerationProgress(10)
    setGenerationStage('Enviando workflow a ComfyUI...')
    setGeneratedImage(null)
    
    try {
      const options = {
        width: imageSettings.width,
        height: imageSettings.height,
        steps: imageSettings.steps,
        cfg: imageSettings.cfg,
        denoise: imageSettings.denoise,
        seed: Math.floor(Math.random() * 4294967295)
      }

      console.log('🚀 Enviando a comfyAPI con TU workflow:', {
        prompt: data.prompt,
        negativePrompt: imageSettings.negativePrompt,
        options
      })

      setGenerationProgress(30)
      setGenerationStage('Procesando con tu workflow real...')

      const result = await comfyAPI.generateImage(
        data.prompt, 
        imageSettings.negativePrompt, 
        options
      )
      
      if (result.success) {
        setGenerationProgress(100)
        setGenerationStage('¡Imagen generada exitosamente!')
        
        setGeneratedImage({
          url: result.imageUrl,
          filename: result.filename,
          prompt: data.prompt,
          negativePrompt: imageSettings.negativePrompt,
          settings: options,
          prompt_id: result.prompt_id
        })

        console.log('🎉 Imagen recuperada:', result.imageUrl)
      } else {
        throw new Error(result.message)
      }
      
    } catch (error) {
      console.error('Error generating image:', error)
      setGenerationStage(`Error: ${error.message}`)
      setGenerationProgress(0)
      alert(`Error: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  const getStageText = (stage) => {
    switch (stage) {
      case 'checking': return 'Verificando modelo epicRealism...'
      case 'queuing': return 'Enviando prompt a ComfyUI...'
      case 'generating': return 'Generando imagen...'
      case 'finalizing': return 'Finalizando...'
      case 'complete': return '¡Completado!'
      case 'error': return 'Error en la generación'
      case 'warning': return 'Advertencia'
      default: return 'Procesando...'
    }
  }

  const handleSubmitToChallenge = () => {
    if (!generatedImage) return
    
    // Simular envío
    console.log('Submitting to challenge:', {
      challengeId: id,
      image: generatedImage,
      timestamp: new Date()
    })
    
    setSubmitDialogOpen(false)
    alert('¡Imagen enviada exitosamente al challenge!')
    navigate('/gallery')
  }

  const handleRegenerateWithPrompt = (prompt) => {
    setValue('prompt', prompt)
    handleSubmit(handleGenerate)({ prompt })
  }

  const handleDownloadImage = () => {
    if (generatedImage && generatedImage.url) {
      const link = document.createElement('a')
      link.href = generatedImage.url
      link.download = `genflow-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Challenge Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          {challenge.title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {challenge.description}
        </Typography>
        
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item>
            <Chip 
              icon={<Timer />} 
              label={challenge.timeLeft} 
              color="warning" 
              variant="outlined" 
            />
          </Grid>
          <Grid item>
            <Chip 
              icon={<People />} 
              label={`${challenge.participants} participantes`} 
              color="primary" 
              variant="outlined" 
            />
          </Grid>
          <Grid item>
            <Chip 
              label={challenge.difficulty} 
              color="info" 
              variant="outlined" 
            />
          </Grid>
          <Grid item>
            <Chip 
              label={`Premio: ${challenge.prize}`} 
              color="success" 
              variant="filled" 
            />
          </Grid>
        </Grid>
      </Box>

      {/* ComfyUI Connection Status */}
      <Box sx={{ mb: 3 }}>
        <Alert 
          severity={comfyUIConnected ? "success" : "warning"}
          sx={{ mb: 2 }}
        >
          {comfyUIConnected 
            ? "✅ Conectado a ComfyUI - Listo para generar imágenes reales"
            : `⚠️ ${connectionError || 'ComfyUI desconectado - Las imágenes no se generarán'}`
          }
        </Alert>
      </Box>

      <Grid container spacing={4}>
        {/* Left Column - Generator */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                <FaMagic style={{ marginRight: '8px' }} />
                Generador de Imágenes
              </Typography>
              
              <Box component="form" onSubmit={handleSubmit(handleGenerate)}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Describe tu imagen (prompt)"
                  placeholder="Ej: Una ciudad cyberpunk flotando en el espacio, con neones azules y rosas, vista desde una nave espacial..."
                  {...register('prompt', {
                    required: 'El prompt es requerido',
                    minLength: {
                      value: 10,
                      message: 'Mínimo 10 caracteres'
                    }
                  })}
                  error={!!errors.prompt}
                  helperText={errors.prompt?.message}
                  sx={{ mb: 3 }}
                />

                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<PhotoCamera />}
                    disabled={isGenerating || !comfyUIConnected}
                    size="large"
                  >
                    {isGenerating ? 'Generando...' : 'Generar Imagen'}
                  </Button>
                  
                  {generatedImage && (
                    <Button
                      variant="outlined"
                      startIcon={<Refresh />}
                      onClick={handleSubmit(handleGenerate)}
                      disabled={isGenerating || !comfyUIConnected}
                    >
                      Regenerar
                    </Button>
                  )}

                  <Button
                    variant="text"
                    startIcon={<Settings />}
                    onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
                  >
                    Configuración
                  </Button>
                </Box>

                {/* Advanced Settings */}
                {showAdvancedSettings && (
                  <Card variant="outlined" sx={{ mb: 3, p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Configuración Avanzada
                    </Typography>
                    
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <Typography gutterBottom>Ancho: {imageSettings.width}px</Typography>
                        <Slider
                          value={imageSettings.width}
                          onChange={(e, value) => setImageSettings(prev => ({ ...prev, width: value }))}
                          min={256}
                          max={1024}
                          step={64}
                          marks={[
                            { value: 512, label: '512' },
                            { value: 768, label: '768' },
                            { value: 1024, label: '1024' }
                          ]}
                        />
                      </Grid>
                      
                      <Grid item xs={12} md={6}>
                        <Typography gutterBottom>Alto: {imageSettings.height}px</Typography>
                        <Slider
                          value={imageSettings.height}
                          onChange={(e, value) => setImageSettings(prev => ({ ...prev, height: value }))}
                          min={256}
                          max={1024}
                          step={64}
                          marks={[
                            { value: 512, label: '512' },
                            { value: 768, label: '768' },
                            { value: 1024, label: '1024' }
                          ]}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <Typography gutterBottom>Steps: {imageSettings.steps}</Typography>
                        <Slider
                          value={imageSettings.steps}
                          onChange={(e, value) => setImageSettings(prev => ({ ...prev, steps: value }))}
                          min={10}
                          max={50}
                          step={1}
                          marks={[
                            { value: 20, label: '20' },
                            { value: 32, label: '32' },
                            { value: 40, label: '40' }
                          ]}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <Typography gutterBottom>CFG Scale: {imageSettings.cfg}</Typography>
                        <Slider
                          value={imageSettings.cfg}
                          onChange={(e, value) => setImageSettings(prev => ({ ...prev, cfg: value }))}
                          min={1}
                          max={10}
                          step={0.1}
                          marks={[
                            { value: 3, label: '3' },
                            { value: 5, label: '5' },
                            { value: 7, label: '7' }
                          ]}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <Typography gutterBottom>Denoise: {imageSettings.denoise}</Typography>
                        <Slider
                          value={imageSettings.denoise}
                          onChange={(e, value) => setImageSettings(prev => ({ ...prev, denoise: value }))}
                          min={0.1}
                          max={1.0}
                          step={0.01}
                          marks={[
                            { value: 0.5, label: '0.5' },
                            { value: 0.75, label: '0.75' },
                            { value: 0.99, label: '0.99' }
                          ]}
                        />
                      </Grid>

                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Prompt Negativo"
                          multiline
                          rows={4}
                          value={imageSettings.negativePrompt}
                          onChange={(e) => setImageSettings(prev => ({ ...prev, negativePrompt: e.target.value }))}
                          placeholder="blurry, low quality, distorted, ugly..."
                          sx={{ mt: 1 }}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                )}

                {isGenerating && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {generationStage} {generationProgress > 0 && `${generationProgress}%`}
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={generationProgress} 
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>

          {/* Generated Image Display */}
          {generatedImage && (
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Imagen Generada
                </Typography>
                <CardMedia
                  component="img"
                  image={generatedImage.url}
                  alt="Generated image"
                  sx={{ 
                    borderRadius: 2,
                    maxHeight: 400,
                    objectFit: 'contain',
                    bgcolor: 'grey.100',
                    mb: 2
                  }}
                  onError={(e) => {
                    console.error('Error loading image:', e.target.src)
                    e.target.alt = 'Error cargando imagen'
                  }}
                />
                
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Prompt:</strong> {generatedImage.prompt || 'No disponible'}<br/>
                  <strong>Archivo:</strong> {generatedImage.filename || 'Desconocido'}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <Button
                    variant="contained"
                    startIcon={<Send />}
                    onClick={() => setSubmitDialogOpen(true)}
                  >
                    Enviar al Challenge
                  </Button>
                  <Button variant="outlined" startIcon={<Download />} onClick={handleDownloadImage}>
                    Descargar
                  </Button>
                  <Button variant="outlined" startIcon={<Share />}>
                    Compartir
                  </Button>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  <strong>Generado con ComfyUI</strong><br/>
                  Modelo: epicrealismXL_vxviiCrystalclear.safetensors
                </Typography>
              </CardContent>
            </Card>
          )}

          {/* Prompt Suggestions */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <FaLightbulb style={{ marginRight: '8px' }} />
                Sugerencias de Prompts
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Prueba estos prompts para inspirarte:
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {promptSuggestions.map((prompt, index) => (
                  <Button
                    key={index}
                    variant="outlined"
                    size="small"
                    onClick={() => handleRegenerateWithPrompt(prompt)}
                    sx={{ 
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      textTransform: 'none'
                    }}
                  >
                    {prompt}
                  </Button>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Challenge Info */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Reglas del Challenge
              </Typography>
              <Box component="ul" sx={{ m: 0, pl: 2 }}>
                {challenge.rules.map((rule, index) => (
                  <Typography component="li" variant="body2" key={index} sx={{ mb: 1 }}>
                    {rule}
                  </Typography>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Estado del Challenge
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {challenge.submissions} envíos de {challenge.participants} participantes
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={(challenge.submissions / challenge.participants) * 100}
                sx={{ mb: 1 }}
              />
              <Typography variant="caption" color="text.secondary">
                {Math.round((challenge.submissions / challenge.participants) * 100)}% de participación
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Submit Confirmation Dialog */}
      <Dialog 
        open={submitDialogOpen} 
        onClose={() => setSubmitDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Confirmar Envío al Challenge
        </DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            ¿Estás seguro de que quieres enviar esta imagen al challenge "{challenge.title}"?
          </Typography>
          {generatedImage && (
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <CardMedia
                component="img"
                image={generatedImage.url}
                alt="Image to submit"
                sx={{ 
                  maxHeight: 200,
                  objectFit: 'contain',
                  borderRadius: 1
                }}
              />
            </Box>
          )}
          <Alert severity="info" sx={{ mt: 2 }}>
            Una vez enviada, no podrás modificar tu participación.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSubmitDialogOpen(false)}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSubmitToChallenge}
            variant="contained"
          >
            Confirmar Envío
          </Button>
        </DialogActions>
      </Dialog>

      {/* Floating Generate Button for Mobile */}
      {!generatedImage && (
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', lg: 'none' }
          }}
          onClick={handleSubmit(handleGenerate)}
          disabled={isGenerating}
        >
          {isGenerating ? <CircularProgress size={24} /> : <PhotoCamera />}
        </Fab>
      )}
    </Container>
  )
}

export default Challenge