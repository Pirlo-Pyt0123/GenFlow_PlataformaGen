import React, { useState, useEffect } from 'react'
import {
  Container,
  Typography,
  Box,
  Button,
  Alert,
  Card,
  CardContent,
  TextField,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material'
import { CheckCircle, Error, Refresh } from '@mui/icons-material'
import simpleComfyUI from '../services/simpleComfyUI'

const ConnectionTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('testing')
  const [connectionMessage, setConnectionMessage] = useState('')
  const [connectionData, setConnectionData] = useState(null)
  const [originalError, setOriginalError] = useState('')
  const [testPrompt, setTestPrompt] = useState('beautiful landscape')
  const [promptResult, setPromptResult] = useState(null)
  const [isTestingPrompt, setIsTestingPrompt] = useState(false)
  const [manualTestUrl, setManualTestUrl] = useState('http://localhost:8188')
  const [isLoading, setIsLoading] = useState(false)
  const [historyData, setHistoryData] = useState(null)
  const [modelsData, setModelsData] = useState(null)
  const [selectedModel, setSelectedModel] = useState('epicrealismXL_vxviiCrystalclear.safetensors')

  useEffect(() => {
    testConnection()
  }, [])

  const testConnection = async () => {
    setIsLoading(true)
    setConnectionStatus('testing')
    setConnectionMessage('Probando conexión...')
    
    try {
      const result = await simpleComfyUI.testConnection()
      
      if (result.success) {
        setConnectionStatus('success')
        setConnectionMessage(result.message)
        setConnectionData(result.data)
        setOriginalError('')
      } else {
        setConnectionStatus('error')
        setConnectionMessage(result.message)
        setOriginalError(result.originalError || '')
      }
    } catch (error) {
      setConnectionStatus('error')
      setConnectionMessage('Error inesperado: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const checkHistory = async () => {
    try {
      const result = await simpleComfyUI.getHistory()
      if (result.success) {
        setHistoryData(result.data)
      }
    } catch (error) {
      console.error('Error getting history:', error)
    }
  }

  const checkModels = async () => {
    try {
      console.log('🔍 Iniciando verificación de modelos...')
      const result = await simpleComfyUI.getAvailableModels()
      console.log('📄 Resultado completo:', result)
      if (result.success) {
        setModelsData(result)
      } else {
        console.error('❌ Error:', result.message)
      }
    } catch (error) {
      console.error('❌ Error inesperado:', error)
    }
  }

  const testBasicPrompt = async () => {
    if (connectionStatus !== 'success') {
      alert('Primero debes conectarte a ComfyUI')
      return
    }

    // Verificar si el modelo está disponible antes de enviar
    const modelAvailable = await simpleComfyUI.isModelAvailable(selectedModel)
    if (!modelAvailable) {
      alert(`El modelo "${selectedModel}" no está disponible. Verifica los modelos disponibles.`)
      return
    }

    setIsTestingPrompt(true)
    setPromptResult(null)

    try {
      // Probar primero con el workflow exacto que sabemos que funciona
      console.log('🧪 Probando con workflow exacto...')
      const exactResult = await simpleComfyUI.sendExactWorkflow(testPrompt, selectedModel)
      
      if (exactResult.success) {
        setPromptResult({
          success: true,
          message: '✅ Workflow exacto enviado correctamente. Verificando finalización...',
          data: exactResult.data,
          promptId: exactResult.promptId
        })
        
        // Si el workflow exacto funciona, intentar obtener el resultado
        if (exactResult.promptId) {
          console.log('⏳ Esperando finalización...')
          setTimeout(async () => {
            const status = await simpleComfyUI.checkPromptStatus(exactResult.promptId)
            if (status.success && status.images) {
              setPromptResult(prev => ({
                ...prev,
                images: status.images,
                message: '✅ Imagen generada exitosamente con workflow exacto!'
              }))
            }
          }, 3000)
        }
      } else {
        // Si el workflow exacto falla, usar el método anterior
        console.log('❌ Workflow exacto falló, intentando método anterior...')
        const result = await simpleComfyUI.sendBasicPrompt(testPrompt, selectedModel)
        setPromptResult(result)
      }
      
      if (result.success && result.promptId) {
        console.log('Prompt enviado con ID:', result.promptId)
        // Podrías aquí hacer polling para verificar el estado
      }
    } catch (error) {
      setPromptResult({
        success: false,
        message: 'Error inesperado: ' + error.message
      })
    } finally {
      setIsTestingPrompt(false)
    }
  }

  const testPort = async (port) => {
    setIsLoading(true)
    setConnectionStatus('testing')
    setConnectionMessage(`Probando puerto ${port}...`)
    
    try {
      const url = `http://localhost:${port}/system_stats`
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors'
      })
      
      if (response.ok) {
        const data = await response.json()
        setConnectionStatus('success')
        setConnectionMessage(`✅ Conexión exitosa en puerto ${port}`)
        setConnectionData(data)
        setManualTestUrl(`http://localhost:${port}`)
      } else {
        setConnectionStatus('error')
        setConnectionMessage(`❌ Puerto ${port} respondió pero con error: ${response.status}`)
      }
    } catch (error) {
      setConnectionStatus('error')
      setConnectionMessage(`❌ Puerto ${port} no accesible: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'testing':
        return <CircularProgress size={24} />
      case 'success':
        return <CheckCircle color="success" />
      case 'error':
        return <Error color="error" />
      default:
        return null
    }
  }

  const getStatusSeverity = () => {
    switch (connectionStatus) {
      case 'testing':
        return 'info'
      case 'success':
        return 'success'
      case 'error':
        return 'error'
      default:
        return 'info'
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Test de Conexión ComfyUI
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Prueba básica para verificar si podemos conectarnos a ComfyUI usando el proxy de Vite (/api → localhost:8188)
      </Typography>

      {/* Connection Status */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            {getStatusIcon()}
            <Typography variant="h6" sx={{ ml: 1 }}>
              Estado de Conexión
            </Typography>
          </Box>

          <Alert severity={getStatusSeverity()} sx={{ mb: 2 }}>
            {connectionMessage}
            {originalError && (
              <Box sx={{ mt: 1, fontSize: '0.8rem', opacity: 0.8 }}>
                Error técnico: {originalError}
              </Box>
            )}
          </Alert>

          <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <Button 
              variant="outlined" 
              startIcon={<Refresh />}
              onClick={testConnection}
              disabled={isLoading}
            >
              {isLoading ? 'Probando...' : 'Probar Conexión'}
            </Button>
            
            <Button
              variant="text"
              onClick={() => window.open(manualTestUrl, '_blank')}
            >
              Abrir ComfyUI en navegador
            </Button>

            <Button
              variant="outlined"
              onClick={checkHistory}
              disabled={isLoading}
            >
              Ver Historial
            </Button>

            <Button
              variant="outlined"
              onClick={checkModels}
              disabled={isLoading}
            >
              Verificar Modelos
            </Button>
          </Box>

          {/* Quick port tests */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Pruebas rápidas de puertos comunes:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {[8188, 8000, 3000, 7860].map(port => (
                <Button 
                  key={port}
                  size="small" 
                  variant="outlined"
                  onClick={() => testPort(port)}
                  disabled={isLoading}
                >
                  Puerto {port}
                </Button>
              ))}
            </Box>
            <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
              ComfyUI normalmente usa 8188, pero puede variar según la configuración
            </Typography>
          </Box>

          {/* Show connection data if available */}
          {connectionData && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Estado de la cola:
              </Typography>
              <Typography variant="body2" component="pre" sx={{ fontSize: '0.8rem' }}>
                {JSON.stringify(connectionData, null, 2)}
              </Typography>
            </Box>
          )}

          {/* Show models data if available */}
          {modelsData && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                🎯 Modelos disponibles en ComfyUI:
              </Typography>
              
              {modelsData.models && modelsData.models.length > 0 ? (
                <>
                  <Box sx={{ maxHeight: 200, overflow: 'auto', p: 1, bgcolor: 'white', borderRadius: 1 }}>
                    {modelsData.models.map((model, index) => (
                      <Typography key={index} variant="body2" sx={{ 
                        fontFamily: 'monospace', 
                        color: model === selectedModel ? 'primary.main' : 'text.primary',
                        fontWeight: model === selectedModel ? 'bold' : 'normal',
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'grey.100' }
                      }}
                      onClick={() => setSelectedModel(model)}
                      >
                        {model === selectedModel ? '✓ ' : '• '}{model}
                      </Typography>
                    ))}
                  </Box>
                  
                  {modelsData.epicRealismModels && modelsData.epicRealismModels.length > 0 && (
                    <Box sx={{ mt: 2, p: 1, bgcolor: 'info.light', borderRadius: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        🎨 Modelos EpicRealism detectados:
                      </Typography>
                      {modelsData.epicRealismModels.map((model, index) => (
                        <Typography key={index} variant="body2" sx={{ 
                          fontFamily: 'monospace', 
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' }
                        }}
                        onClick={() => setSelectedModel(model)}
                        >
                          🎯 {model}
                        </Typography>
                      ))}
                      <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                        Haz clic en cualquiera para seleccionarlo
                      </Typography>
                    </Box>
                  )}
                  
                  <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                    Haz clic en un modelo para seleccionarlo. El modelo marcado con ✓ se usará para generar imágenes
                  </Typography>
                </>
              ) : (
                <>
                  <Typography variant="body2" color="warning.main" sx={{ mb: 2 }}>
                    ⚠️ No se pudieron cargar los modelos de la forma esperada
                  </Typography>
                  
                  {modelsData.fullCheckpointData && (
                    <>
                      <Box sx={{ p: 1, bgcolor: 'white', borderRadius: 1, maxHeight: 150, overflow: 'auto', mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom>
                          📋 Estructura completa de CheckpointLoaderSimple:
                        </Typography>
                        <Typography variant="body2" component="pre" sx={{ fontSize: '0.7rem', whiteSpace: 'pre-wrap' }}>
                          {JSON.stringify(modelsData.fullCheckpointData, null, 2)}
                        </Typography>
                      </Box>
                      
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        💡 <strong>Instrucciones:</strong>
                      </Typography>
                      <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 1 }}>
                        1. Busca en la estructura de arriba la sección "ckpt_name"<br/>
                        2. Copia el nombre exacto de tu modelo (epicrealismXL_vxviiCrystalclear.safetensors)<br/>
                        3. Pégalo en el campo de texto del modelo abajo
                      </Typography>
                    </>
                  )}
                  
                  {modelsData.rawData && (
                    <Box sx={{ p: 1, bgcolor: 'grey.100', borderRadius: 1, maxHeight: 100, overflow: 'auto' }}>
                      <Typography variant="subtitle2" gutterBottom>
                        🔧 Datos raw de ckpt_name:
                      </Typography>
                      <Typography variant="body2" component="pre" sx={{ fontSize: '0.7rem', whiteSpace: 'pre-wrap' }}>
                        {JSON.stringify(modelsData.rawData, null, 2)}
                      </Typography>
                    </Box>
                  )}
                </>
              )}
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Basic Prompt Test */}
      {connectionStatus === 'success' && (
        <Card>
          <CardContent>
            <Typography variant="subtitle2" gutterBottom>
              Prueba de Workflow Completo
            </Typography>
            
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Envía un prompt real para generar una imagen usando el workflow de ComfyUI:
            </Typography>

            <TextField
              fullWidth
              label="Prompt para generar imagen"
              value={testPrompt}
              onChange={(e) => setTestPrompt(e.target.value)}
              sx={{ mb: 2 }}
              placeholder="beautiful landscape, detailed, high quality"
              multiline
              rows={3}
            />

            {modelsData && modelsData.models && modelsData.models.length > 0 ? (
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Modelo a usar</InputLabel>
                <Select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  label="Modelo a usar"
                >
                  {modelsData.models.map((model, index) => (
                    <MenuItem key={index} value={model}>
                      {model}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            ) : (
              <TextField
                fullWidth
                label="Nombre del modelo (manual)"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                sx={{ mb: 2 }}
                placeholder="epicrealismXL_vxviiCrystalclear.safetensors"
                helperText="Escribe el nombre exacto del modelo que aparece en ComfyUI"
              />
            )}

            <Button
              variant="contained"
              onClick={testBasicPrompt}
              disabled={isTestingPrompt || !testPrompt.trim()}
              sx={{ mb: 2, mr: 2 }}
            >
              {isTestingPrompt ? 'Generando Imagen...' : 'Generar Imagen de Prueba'}
            </Button>

            <Button
              variant="outlined"
              onClick={async () => {
                setIsTestingPrompt(true)
                setPromptResult(null)
                try {
                  const result = await simpleComfyUI.sendExactWorkflow(testPrompt, selectedModel)
                  setPromptResult(result)
                } finally {
                  setIsTestingPrompt(false)
                }
              }}
              disabled={isTestingPrompt || !testPrompt.trim()}
              sx={{ mb: 2, mr: 2 }}
            >
              {isTestingPrompt ? 'Enviando...' : 'Probar Workflow Exacto'}
            </Button>

            <Button
              variant="outlined"
              color="warning"
              onClick={async () => {
                setIsTestingPrompt(true)
                setPromptResult(null)
                try {
                  const result = await simpleComfyUI.sendBasicPromptForced(testPrompt, selectedModel)
                  setPromptResult(result)
                  
                  if (result.success && result.promptId) {
                    console.log('⏳ Verificando estado del workflow forzado...')
                    setTimeout(async () => {
                      const status = await simpleComfyUI.checkPromptStatus(result.promptId)
                      if (status.success && status.images) {
                        setPromptResult(prev => ({
                          ...prev,
                          images: status.images,
                          message: '✅ Imagen generada con workflow forzado!'
                        }))
                      }
                    }, 5000)
                  }
                } finally {
                  setIsTestingPrompt(false)
                }
              }}
              disabled={isTestingPrompt || !testPrompt.trim()}
              sx={{ mb: 2 }}
            >
              {isTestingPrompt ? 'Forzando...' : 'Forzar Envío (Sin Verificar Modelo)'}
            </Button>

            <Typography variant="caption" color="info.main" sx={{ display: 'block', mt: 2 }}>
              💡 <strong>Estrategias de prueba:</strong><br/>
              • <strong>Workflow Exacto:</strong> Usa exactamente el JSON que funciona en ComfyUI<br/>
              • <strong>Forzar Envío:</strong> Omite la verificación automática de modelos<br/>
              • Tu modelo puede existir aunque no aparezca en la lista detectada automáticamente
            </Typography>

            {promptResult && (
              <Alert severity={promptResult.success ? 'success' : 'error'} sx={{ mb: 2 }}>
                {promptResult.message}
                
                {promptResult.success && promptResult.images && promptResult.images.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      🎨 Imagen(es) generada(s):
                    </Typography>
                    {promptResult.images.map((image, index) => (
                      <Box key={index} sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          📄 {image.filename}
                        </Typography>
                        <img 
                          src={image.url}
                          alt={`Generated ${index + 1}`}
                          style={{ 
                            maxWidth: '100%', 
                            maxHeight: '400px', 
                            borderRadius: '8px',
                            border: '2px solid #ddd'
                          }}
                          onError={(e) => {
                            console.error('Error loading image:', e.target.src)
                            e.target.style.display = 'none'
                          }}
                          onLoad={() => {
                            console.log('✅ Imagen cargada correctamente:', image.url)
                          }}
                        />
                        <Box sx={{ mt: 1 }}>
                          <Button 
                            size="small" 
                            variant="outlined"
                            href={image.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Abrir imagen completa
                          </Button>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
                
                {promptResult.data && (
                  <Box sx={{ mt: 1, p: 1, bgcolor: 'rgba(0,0,0,0.1)', borderRadius: 1 }}>
                    <Typography variant="body2" component="pre" sx={{ fontSize: '0.8rem' }}>
                      {JSON.stringify(promptResult.data, null, 2)}
                    </Typography>
                  </Box>
                )}
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <Box sx={{ mt: 4, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
        <Typography variant="subtitle2" gutterBottom>
          � Pasos para solucionar "Network Error":
        </Typography>
        <Typography variant="body2" component="div">
          1. <strong>Verifica que ComfyUI esté corriendo:</strong><br/>
          &nbsp;&nbsp;&nbsp;- Abre una terminal/cmd<br/>
          &nbsp;&nbsp;&nbsp;- Ve a la carpeta de ComfyUI<br/>
          &nbsp;&nbsp;&nbsp;- Ejecuta: <code>python main.py --listen --enable-cors-header</code><br/><br/>
          
          2. <strong>Verifica el puerto:</strong><br/>
          &nbsp;&nbsp;&nbsp;- Debe mostrar algo como "Starting server on 0.0.0.0:8188"<br/>
          &nbsp;&nbsp;&nbsp;- Haz clic en "Abrir ComfyUI en navegador" arriba<br/><br/>
          
          3. <strong>Si ComfyUI abre pero sigue sin conectar:</strong><br/>
          &nbsp;&nbsp;&nbsp;- Es problema de CORS (como el que acabas de tener)<br/>
          &nbsp;&nbsp;&nbsp;- Asegúrate de usar: <code>python main.py --listen --enable-cors-header --cors-header='*'</code><br/><br/>
          
          4. <strong>Comandos completos recomendados:</strong><br/>
          &nbsp;&nbsp;&nbsp;- <code>python main.py --listen --enable-cors-header --cors-header='*' --port 8188</code><br/>
          &nbsp;&nbsp;&nbsp;- O: <code>python main.py --listen 0.0.0.0 --port 8188 --enable-cors-header</code>
        </Typography>
      </Box>

      <Box sx={{ mt: 2, p: 2, bgcolor: 'warning.light', borderRadius: 1 }}>
        <Typography variant="subtitle2" gutterBottom>
          ⚠️ Error más común:
        </Typography>
        <Typography variant="body2">
          Si ComfyUI funciona en tu navegador pero no se conecta desde aquí, 
          necesitas iniciar ComfyUI con <code>--enable-cors-header --cors-header='*'</code> 
          para permitir conexiones desde aplicaciones web como esta.
        </Typography>
      </Box>

      {/* History Data */}
      {historyData && (
        <Box sx={{ mt: 4, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            📋 Historial de ComfyUI (últimas generaciones):
          </Typography>
          <Box sx={{ maxHeight: 300, overflow: 'auto', p: 1, bgcolor: 'white', borderRadius: 1 }}>
            <Typography variant="body2" component="pre" sx={{ fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
              {JSON.stringify(historyData, null, 2)}
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
            Esto muestra los workflows ejecutados recientemente con detalles de las imágenes generadas.
          </Typography>
        </Box>
      )}
    </Container>
  )
}

export default ConnectionTest