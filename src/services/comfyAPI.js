// Servicio SUPER SIMPLE y DINÁMICO para ComfyUI
class ComfyAPI {
  constructor() {
    // Conexión directa ya que Postman funciona
    this.baseURL = 'http://localhost:8188'
  }

  async testConnection() {
    try {
      console.log(' Probando conexión con ComfyUI...')
      const response = await fetch(`${this.baseURL}/queue`)
      console.log(' Status de /queue:', response.status)
      
      if (response.status === 200) {
        try {
          const nodeResponse = await fetch(`${this.baseURL}/object_info`)
          console.log(' Status de /object_info:', nodeResponse.status)
          if (nodeResponse.ok) {
            const nodeInfo = await nodeResponse.json()
            console.log('Nodos disponibles:', Object.keys(nodeInfo).slice(0, 10)) 
          }
        } catch (e) {
          console.log(' No se pudo obtener info de nodos:', e.message)
        }
        
        return { success: true, message: 'ComfyUI responde correctamente' }
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (error) {
      console.error(' Error de conexión:', error)
      return { success: false, message: 'ComfyUI no responde: ' + error.message }
    }
  }

  // Workflow REAL de tu ComfyUI - ¡Este definitivamente funciona!
  buildWorkflow(prompt, negativePrompt = "no multiple pieces, no grass, no leaves, no metal, no tree trunks, no cropped wood, no strong blur, no colorful background", options = {}) {
    // Opciones configurables con valores por defecto de tu workflow
    const config = {
      modelName: options.modelName || 'epicrealismXL_vxviiCrystalclear.safetensors',
      width: options.width || 1024,
      height: options.height || 1024,
      steps: options.steps || 32,
      cfg: options.cfg || 3,
      denoise: options.denoise || 0.99,
      seed: options.seed || Math.floor(Math.random() * 4294967295), // Rango completo
      sampler: options.sampler || 'euler',
      scheduler: options.scheduler || 'normal',
      filename: options.filename || 'genflow'
    }

    return {
      "3": {
        "inputs": {
          "seed": config.seed,
          "steps": config.steps,
          "cfg": config.cfg,
          "sampler_name": config.sampler,
          "scheduler": config.scheduler,
          "denoise": config.denoise,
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
          "ckpt_name": config.modelName
        },
        "class_type": "CheckpointLoaderSimple",
        "_meta": {
          "title": "Cargar Punto de Control"
        }
      },
      "5": {
        "inputs": {
          "width": config.width,
          "height": config.height,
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
          "text": negativePrompt,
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
          "filename_prefix": config.filename,
          "images": ["8", 0]
        },
        "class_type": "SaveImage",
        "_meta": {
          "title": "Guardar Imagen"
        }
      }
    }
  }

  // Generar imagen usando TU workflow real + recuperar la imagen
  async generateImage(prompt, negativePrompt, options = {}) {
    try {
      console.log('🎯 Generando imagen con TU workflow real:', { 
        prompt, 
        negativePrompt: negativePrompt || 'default',
        options 
      })
      
      const workflow = this.buildWorkflow(prompt, negativePrompt, options)
      const client_id = "genflow_" + Date.now()
      const payload = {
        "prompt": workflow,
        "client_id": client_id
      }

      console.log('📦 Enviando payload con TU workflow:', JSON.stringify(payload, null, 2))

      // 1. Enviar el workflow
      const response = await fetch(`${this.baseURL}/prompt`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      console.log('📡 Respuesta status:', response.status)

      if (response.status === 403) {
        const errorText = await response.text()
        console.error('❌ Error 403 completo:', errorText)
        throw new Error(`Error 403: ComfyUI rechazó el workflow. Detalle: ${errorText}`)
      }
      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Error HTTP:', errorText)
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      const result = await response.json()
      console.log('✅ Workflow enviado exitosamente:', result)

      // 2. Obtener el prompt_id para monitorear
      const prompt_id = result.prompt_id
      if (!prompt_id) {
        throw new Error('No se recibió prompt_id del servidor')
      }

      console.log('🔍 Monitoreando prompt_id:', prompt_id)

      // 3. Esperar a que complete y obtener la imagen
      const imageResult = await this.waitForCompletion(prompt_id)
      
      return {
        success: true,
        message: 'Imagen generada exitosamente usando TU configuración real',
        imageUrl: imageResult.imageUrl,
        filename: imageResult.filename,
        prompt_id: prompt_id,
        result
      }
    } catch (error) {
      console.error('💥 Error en generateImage:', error)
      return { success: false, message: error.message }
    }
  }

  // Esperar a que complete la generación y obtener la imagen
  async waitForCompletion(prompt_id, maxWaitTime = 120000) {
    console.log('⏳ Esperando completación para prompt_id:', prompt_id)
    
    const startTime = Date.now()
    
    while (Date.now() - startTime < maxWaitTime) {
      try {
        // Verificar el estado de la queue
        const queueResponse = await fetch(`${this.baseURL}/queue`)
        const queueData = await queueResponse.json()
        
        // Ver si nuestro prompt_id está en running o pending
        const isRunning = queueData.queue_running.some(item => item[1] === prompt_id)
        const isPending = queueData.queue_pending.some(item => item[1] === prompt_id)
        
        console.log('📊 Estado queue:', { isRunning, isPending, prompt_id })
        
        if (!isRunning && !isPending) {
          // La tarea terminó, obtener el resultado
          console.log('✅ Tarea completada, obteniendo imagen...')
          return await this.getGeneratedImage(prompt_id)
        }
        
        // Esperar 1 segundo antes de verificar de nuevo
        await new Promise(resolve => setTimeout(resolve, 1000))
        
      } catch (error) {
        console.error('Error monitoreando queue:', error)
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
    }
    
    throw new Error('Timeout esperando completación de la imagen')
  }

  // Obtener la imagen generada
  async getGeneratedImage(prompt_id) {
    try {
      // Obtener el historial para este prompt_id
      const historyResponse = await fetch(`${this.baseURL}/history/${prompt_id}`)
      const historyData = await historyResponse.json()
      
      console.log('📜 Historial completo:', historyData)
      
      if (!historyData[prompt_id]) {
        throw new Error('No se encontró el prompt_id en el historial')
      }
      
      const outputs = historyData[prompt_id].outputs
      console.log('📤 Outputs encontrados:', outputs)
      
      // Buscar el nodo SaveImage (debería ser el nodo 9 en tu workflow)
      let imageInfo = null
      for (const [nodeId, output] of Object.entries(outputs)) {
        if (output.images && output.images.length > 0) {
          imageInfo = output.images[0]
          break
        }
      }
      
      if (!imageInfo) {
        throw new Error('No se encontró imagen en los outputs')
      }
      
      console.log('🖼️ Imagen encontrada:', imageInfo)
      
      // Construir URL de la imagen
      const imageUrl = `${this.baseURL}/view?filename=${imageInfo.filename}&subfolder=${imageInfo.subfolder || ''}&type=${imageInfo.type || 'output'}`
      
      console.log('🔗 URL de imagen:', imageUrl)
      
      return {
        imageUrl: imageUrl,
        filename: imageInfo.filename,
        subfolder: imageInfo.subfolder,
        type: imageInfo.type
      }
      
    } catch (error) {
      console.error('Error obteniendo imagen:', error)
      throw error
    }
  }
}

export default new ComfyAPI()
