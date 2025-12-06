import axios from 'axios'

// Cambia la baseURL a /api (Vite redirige localmente)
const COMFY_UI_BASE_URL = '/api'

class SimpleComfyUIService {
  constructor() {
    this.baseURL = COMFY_UI_BASE_URL
    this.api = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
    })
  }

  // Test basic connection - Cambiamos a usar /prompt en lugar de system_stats
  async testConnection() {
    try {
      console.log('Trying to connect to ComfyUI at:', this.baseURL)

      // Probamos con el endpoint /queue que sabemos que existe
      const response = await fetch(`${this.baseURL}/queue`)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      console.log('Connection successful:', data)

      return { 
        success: true, 
        message: 'Conectado exitosamente a ComfyUI - Queue endpoint responde correctamente',
        data: data 
      }
    } catch (error) {
      console.error('Connection failed:', error)

      let errorMessage = error.message

      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        errorMessage = 'ComfyUI no está corriendo o no es accesible en /api'
      } else if (error.message.includes('CORS')) {
        errorMessage = 'Error de CORS - ComfyUI necesita permitir conexiones desde el navegador'
      } else if (error.message.includes('Network Error')) {
        errorMessage = 'Error de red - Verifica que ComfyUI esté corriendo'
      }
      
      return { 
        success: false, 
        message: errorMessage,
        originalError: error.message
      }
    }
  }

  // Enviar un workflow real a ComfyUI usando el formato exacto que funciona
  async sendBasicPrompt(prompt, modelName = "epicrealismXL_vxviiCrystalclear.safetensors") {
    try {
      console.log('🎯 Iniciando generación con prompt:', prompt, 'usando modelo:', modelName)
      
      // Verificar si el modelo está disponible (pero no bloquear)
      console.log('🔍 Verificando disponibilidad del modelo...')
      const modelCheck = await this.isModelAvailable(modelName)
      if (!modelCheck) {
        console.log('⚠️ Modelo no detectado automáticamente, pero continuando de todos modos...')
        console.log('💡 Es posible que el modelo esté disponible pero no se detecte por la estructura de datos')
      } else {
        console.log('✅ Modelo verificado y disponible')
      }
      
      // Usamos exactamente el mismo formato de workflow que funciona en tu ejemplo
      const workflow = {
        "3": {
          "inputs": {
            "seed": Math.floor(Math.random() * 1000000000),
            "steps": 32,
            "cfg": 3.0,
            "sampler_name": "euler",
            "scheduler": "normal", 
            "denoise": 1.0,
            "model": ["4", 0],
            "positive": ["6", 0],
            "negative": ["7", 0],
            "latent_image": ["5", 0]
          },
          "class_type": "KSampler",
          "_meta": {"title": "KSampler"}
        },
        "4": {
          "inputs": {
            "ckpt_name": modelName // Usar el modelo seleccionado
          },
          "class_type": "CheckpointLoaderSimple",
          "_meta": {"title": "Cargar Punto de Control"}
        },
        "5": {
          "inputs": {
            "width": 1024,
            "height": 1024,
            "batch_size": 1
          },
          "class_type": "EmptyLatentImage",
          "_meta": {"title": "Imagen Latente Vacía"}
        },
        "6": {
          "inputs": {
            "text": prompt,
            "clip": ["4", 1]
          },
          "class_type": "CLIPTextEncode",
          "_meta": {"title": "Codificar Texto CLIP (Prompt)"}
        },
        "7": {
          "inputs": {
            "text": "bad quality, blurry, distorted, ugly, deformed",
            "clip": ["4", 1]
          },
          "class_type": "CLIPTextEncode",
          "_meta": {"title": "Codificar Texto CLIP (Prompt)"}
        },
        "8": {
          "inputs": {
            "samples": ["3", 0],
            "vae": ["4", 2]
          },
          "class_type": "VAEDecode",
          "_meta": {"title": "Decodificación VAE"}
        },
        "9": {
          "inputs": {
            "filename_prefix": "genflow_output",
            "images": ["8", 0]
          },
          "class_type": "SaveImage",
          "_meta": {"title": "Guardar Imagen"}
        }
      }
      
      // Estructura exacta del payload como en tu ejemplo exitoso (simplificado)
      const payload = {
        "prompt": workflow,
        "client_id": "genflow_" + Math.random().toString(36).substr(2, 9)
      }
      
      console.log('🚀 Payload siendo enviado:')
      console.log(JSON.stringify(payload, null, 2))
      
      const response = await this.api.post('/prompt', payload)
      console.log('✅ Workflow enviado exitosamente:', response.data)
      
      const promptId = response.data?.prompt_id
      if (!promptId) {
        throw new Error('No se recibió prompt_id en la respuesta')
      }
      
      console.log(`🎯 Prompt ID: ${promptId}`)
      console.log('⏳ Esperando a que termine la generación...')
      
      // Esperar a que termine la generación
      const completionStatus = await this.waitForCompletion(promptId)
      
      return {
        success: true,
        message: completionStatus.success ? 
          `Imagen generada exitosamente! ${completionStatus.images?.length || 0} imagen(es) creada(s)` :
          'Workflow enviado pero no se pudo confirmar la finalización',
        data: response.data,
        promptId: promptId,
        images: completionStatus.images || [],
        completed: completionStatus.success,
        status: completionStatus.status
      }
    } catch (error) {
      console.error('❌ Failed to send workflow:', error)
      
      let errorMessage = `Error enviando workflow: ${error.message}`
      let errorDetails = {}
      
      if (error.response) {
        console.error('📄 Response status:', error.response.status)
        console.error('📄 Response headers:', error.response.headers)
        console.error('📄 Response data:', error.response.data)
        
        errorMessage += ` (HTTP ${error.response.status})`
        errorDetails.status = error.response.status
        errorDetails.data = error.response.data
        
        if (error.response.data) {
          if (typeof error.response.data === 'string') {
            errorMessage += ` - ${error.response.data}`
          } else {
            errorMessage += ` - ${JSON.stringify(error.response.data)}`
          }
        }
      } else if (error.request) {
        console.error('📄 Request made but no response:', error.request)
        errorMessage += ' - No se recibió respuesta del servidor'
      }
      
      return {
        success: false,
        message: errorMessage,
        details: errorDetails,
        originalError: error.message
      }
    }
  }

  // Consultar el estado de un prompt específico
  async checkPromptStatus(promptId) {
    try {
      const response = await fetch(`${this.baseURL}/history/${promptId}`)
      const data = await response.json()
      
      if (data[promptId]) {
        const promptData = data[promptId]
        const status = promptData.status?.status_str
        const outputs = promptData.outputs
        
        // Buscar imágenes generadas
        let generatedImages = []
        if (outputs) {
          Object.keys(outputs).forEach(nodeId => {
            if (outputs[nodeId].images) {
              outputs[nodeId].images.forEach(img => {
                generatedImages.push({
                  filename: img.filename,
                  subfolder: img.subfolder || "",
                  type: img.type || "output",
                  url: `${this.baseURL}/view?filename=${img.filename}&subfolder=${img.subfolder || ""}&type=${img.type || "output"}`
                })
              })
            }
          })
        }
        
        return {
          success: true,
          status: status,
          completed: status === 'success',
          images: generatedImages,
          data: promptData
        }
      }
      
      return {
        success: false,
        message: 'Prompt ID no encontrado'
      }
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  // Polling para esperar a que termine la generación
  async waitForCompletion(promptId, maxAttempts = 30, intervalMs = 2000) {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      console.log(`🔍 Verificando progreso (intento ${attempt + 1}/${maxAttempts})...`)
      
      const status = await this.checkPromptStatus(promptId)
      
      if (status.success) {
        if (status.completed) {
          console.log('✅ Generación completada!')
          return status
        } else {
          console.log(`⏳ Aún procesando... Estado: ${status.status}`)
        }
      }
      
      // Esperar antes del siguiente intento
      await new Promise(resolve => setTimeout(resolve, intervalMs))
    }
    
    return {
      success: false,
      message: 'Timeout: La generación tardó demasiado'
    }
  }

  // Obtener el historial completo
  async getHistory() {
    try {
      const response = await fetch(`${this.baseURL}/history`)
      const data = await response.json()
      return {
        success: true,
        data: data
      }
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  // Verificar qué modelos están disponibles
  async getAvailableModels() {
    try {
      console.log('🔍 Consultando modelos disponibles...')
      const response = await fetch(`${this.baseURL}/object_info`)
      const data = await response.json()
      
      console.log('📄 Respuesta completa de /object_info:', data)
      
      // En ComfyUI, los modelos de checkpoint están en CheckpointLoaderSimple
      const checkpointLoader = data?.CheckpointLoaderSimple?.input?.required?.ckpt_name
      console.log('🎯 CheckpointLoaderSimple.ckpt_name:', checkpointLoader)
      
      let models = []
      if (Array.isArray(checkpointLoader)) {
        models = checkpointLoader
        console.log('✅ Modelos encontrados (array directo):', models)
      } else if (checkpointLoader && Array.isArray(checkpointLoader[0])) {
        models = checkpointLoader[0]  // A veces está anidado
        console.log('✅ Modelos encontrados (array anidado):', models)
      } else if (checkpointLoader && typeof checkpointLoader === 'object') {
        // A veces viene como objeto con más estructura
        console.log('🔧 Estructura de objeto detectada:', checkpointLoader)
        if (checkpointLoader.default && Array.isArray(checkpointLoader.default)) {
          models = checkpointLoader.default
        } else if (checkpointLoader.choices && Array.isArray(checkpointLoader.choices)) {
          models = checkpointLoader.choices
        } else {
          // Buscar cualquier array en la estructura
          Object.keys(checkpointLoader).forEach(key => {
            if (Array.isArray(checkpointLoader[key])) {
              console.log(`📋 Array encontrado en key "${key}":`, checkpointLoader[key])
              if (!models.length) models = checkpointLoader[key]
            }
          })
        }
      } else {
        console.log('❌ No se encontraron modelos en el formato esperado')
        console.log('🔧 Estructura completa de CheckpointLoaderSimple:', data?.CheckpointLoaderSimple)
      }
      
      // Filtrar modelos que contengan "epicrealism" para debugging
      const epicRealismModels = models.filter(model => 
        model.toLowerCase().includes('epicrealism') || 
        model.toLowerCase().includes('epic') ||
        model.toLowerCase().includes('xl')
      )
      console.log('🎨 Modelos EpicRealism encontrados:', epicRealismModels)
      
      return {
        success: true,
        data: data,
        models: models,
        epicRealismModels: epicRealismModels,
        rawData: checkpointLoader,
        fullCheckpointData: data?.CheckpointLoaderSimple  // Para debugging completo
      }
    } catch (error) {
      console.error('❌ Error obteniendo modelos:', error)
      return {
        success: false,
        message: error.message
      }
    }
  }

  // Verificar si un modelo específico está disponible
  async isModelAvailable(modelName) {
    try {
      const modelsResult = await this.getAvailableModels()
      if (modelsResult.success && modelsResult.models && modelsResult.models.length > 0) {
        console.log(`🔍 Buscando modelo "${modelName}" en la lista:`, modelsResult.models)
        
        // Búsqueda exacta primero
        if (modelsResult.models.includes(modelName)) {
          console.log('✅ Modelo encontrado (coincidencia exacta)')
          return true
        }
        
        // Búsqueda parcial (por si el nombre no coincide exactamente)
        const partialMatch = modelsResult.models.find(model => 
          model.toLowerCase().includes(modelName.toLowerCase()) ||
          modelName.toLowerCase().includes(model.toLowerCase())
        )
        
        if (partialMatch) {
          console.log(`✅ Modelo encontrado con coincidencia parcial: ${partialMatch}`)
          return partialMatch  // Retorna el nombre exacto encontrado
        }
        
        console.log('❌ Modelo no encontrado en la lista automática')
        console.log('🎨 Modelos EpicRealism detectados:', modelsResult.epicRealismModels)
      } else {
        console.log('⚠️ No se pudieron obtener modelos automáticamente')
      }
      
      // Si llegamos aquí, no se encontró automáticamente
      console.log('💡 Sugerencia: El modelo puede existir pero no detectarse automáticamente')
      return false
    } catch (error) {
      console.error('❌ Error checking model availability:', error)
      return false
    }
  }

  // Función que permite enviar workflow sin verificar modelo (para casos edge)
  async sendBasicPromptForced(prompt, modelName = "epicrealismXL_vxviiCrystalclear.safetensors") {
    try {
      console.log('🚀 Enviando workflow SIN verificación de modelo (modo forzado)')
      console.log('🎯 Prompt:', prompt, 'Modelo:', modelName)
      
      // Workflow básico sin verificación de modelo
      const workflow = {
        "3": {
          "inputs": {
            "seed": Math.floor(Math.random() * 1000000000),
            "steps": 20,
            "cfg": 7,
            "sampler_name": "euler",
            "scheduler": "normal", 
            "denoise": 1.0,
            "model": ["4", 0],
            "positive": ["6", 0],
            "negative": ["7", 0],
            "latent_image": ["5", 0]
          },
          "class_type": "KSampler",
          "_meta": {"title": "KSampler"}
        },
        "4": {
          "inputs": {
            "ckpt_name": modelName
          },
          "class_type": "CheckpointLoaderSimple",
          "_meta": {"title": "Cargar Punto de Control"}
        },
        "5": {
          "inputs": {
            "width": 512,
            "height": 512,
            "batch_size": 1
          },
          "class_type": "EmptyLatentImage",
          "_meta": {"title": "Imagen Latente Vacía"}
        },
        "6": {
          "inputs": {
            "text": prompt,
            "clip": ["4", 1]
          },
          "class_type": "CLIPTextEncode",
          "_meta": {"title": "Codificar Texto CLIP (Prompt)"}
        },
        "7": {
          "inputs": {
            "text": "bad quality, blurry, distorted, ugly, deformed",
            "clip": ["4", 1]
          },
          "class_type": "CLIPTextEncode",
          "_meta": {"title": "Codificar Texto CLIP (Prompt)"}
        },
        "8": {
          "inputs": {
            "samples": ["3", 0],
            "vae": ["4", 2]
          },
          "class_type": "VAEDecode",
          "_meta": {"title": "Decodificación VAE"}
        },
        "9": {
          "inputs": {
            "filename_prefix": "genflow_forced",
            "images": ["8", 0]
          },
          "class_type": "SaveImage",
          "_meta": {"title": "Guardar Imagen"}
        }
      }
      
      const payload = {
        "prompt": workflow,
        "client_id": "genflow_forced_" + Math.random().toString(36).substr(2, 9)
      }
      
      console.log('🚀 Payload forzado:')
      console.log(JSON.stringify(payload, null, 2))
      
      const response = await this.api.post('/prompt', payload)
      console.log('✅ Workflow forzado enviado exitosamente:', response.data)
      
      const promptId = response.data?.prompt_id
      if (!promptId) {
        throw new Error('No se recibió prompt_id en la respuesta')
      }
      
      return {
        success: true,
        message: 'Workflow forzado enviado correctamente (sin verificación de modelo)',
        data: response.data,
        promptId: promptId
      }
      
    } catch (error) {
      console.error('❌ Error en workflow forzado:', error)
      
      let errorMessage = `Error en workflow forzado: ${error.message}`
      if (error.response) {
        console.error('Status:', error.response.status)
        console.error('Data:', error.response.data)
        errorMessage += ` (HTTP ${error.response.status})`
        if (error.response.data) {
          errorMessage += ` - ${JSON.stringify(error.response.data)}`
        }
      }
      
      return {
        success: false,
        message: errorMessage
      }
    }
  }

  // Función de prueba usando EXACTAMENTE el mismo workflow que funciona
  async sendExactWorkflow(prompt, modelName = "epicrealismXL_vxviiCrystalclear.safetensors") {
    try {
      console.log('🎯 Enviando workflow EXACTO que sabemos funciona')
      
      // Este es EXACTAMENTE el workflow de tu ejemplo que funciona
      const exactWorkflow = {
        "3": {
          "inputs": {
            "seed": 1666478858,
            "steps": 1,
            "cfg": 3,
            "sampler_name": "euler",
            "scheduler": "normal",
            "denoise": 1,
            "model": ["4", 0],
            "positive": ["6", 0],
            "negative": ["7", 0],
            "latent_image": ["5", 0]
          },
          "class_type": "KSampler",
          "_meta": {
            "title": "KSampler"
          }
        },
        "4": {
          "inputs": {
            "ckpt_name": modelName
          },
          "class_type": "CheckpointLoaderSimple",
          "_meta": {
            "title": "Cargar Punto de Control"
          }
        },
        "5": {
          "inputs": {
            "width": 1024,
            "height": 1024,
            "batch_size": 1
          },
          "class_type": "EmptyLatentImage",
          "_meta": {
            "title": "Imagen Latente Vacía"
          }
        },
        "6": {
          "inputs": {
            "text": prompt,
            "clip": ["4", 1]
          },
          "class_type": "CLIPTextEncode",
          "_meta": {
            "title": "Codificar Texto CLIP (Prompt)"
          }
        },
        "7": {
          "inputs": {
            "text": "no multiple pieces, no grass, no leaves, no metal, no plastic, no tree trunks, no cropped wood, no strong blur, no colorful background, no hands",
            "clip": ["4", 1]
          },
          "class_type": "CLIPTextEncode",
          "_meta": {
            "title": "Codificar Texto CLIP (Prompt)"
          }
        },
        "8": {
          "inputs": {
            "samples": ["3", 0],
            "vae": ["4", 2]
          },
          "class_type": "VAEDecode",
          "_meta": {
            "title": "Decodificación VAE"
          }
        },
        "9": {
          "inputs": {
            "filename_prefix": "genflow_output",
            "images": ["8", 0]
          },
          "class_type": "SaveImage",
          "_meta": {
            "title": "Guardar Imagen"
          }
        }
      }
      
      // EXACTAMENTE el mismo payload que funciona
      const exactPayload = {
        "prompt": exactWorkflow,
        "client_id": "genflow_" + Math.random().toString(36).substr(2, 9)
      }
      
      console.log('🚀 Enviando payload EXACTO:')
      console.log(JSON.stringify(exactPayload, null, 2))
      
      const response = await this.api.post('/prompt', exactPayload)
      console.log('✅ Workflow EXACTO enviado exitosamente:', response.data)
      
      return {
        success: true,
        message: 'Workflow exacto enviado correctamente',
        data: response.data,
        promptId: response.data?.prompt_id
      }
      
    } catch (error) {
      console.error('❌ Error con workflow exacto:', error)
      
      let errorMessage = `Error con workflow exacto: ${error.message}`
      if (error.response) {
        console.error('Status:', error.response.status)
        console.error('Data:', error.response.data)
        errorMessage += ` (HTTP ${error.response.status})`
        if (error.response.data) {
          errorMessage += ` - ${JSON.stringify(error.response.data)}`
        }
      }
      
      return {
        success: false,
        message: errorMessage
      }
    }
  }
}

const simpleComfyUI = new SimpleComfyUIService()

export default simpleComfyUI
