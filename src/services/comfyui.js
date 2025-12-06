import axios from 'axios'

// ComfyUI API configuration
const COMFY_UI_BASE_URL = 'http://localhost:8188'

class ComfyUIService {
  constructor() {
    this.baseURL = COMFY_UI_BASE_URL
    this.api = axios.create({
      baseURL: this.baseURL,
      timeout: 300000, // 5 minutes timeout for generation
    })
  }

  // Get system stats and models
  async getSystemStats() {
    try {
      const response = await this.api.get('/system_stats')
      return response.data
    } catch (error) {
      console.error('Error getting system stats:', error)
      throw new Error('No se puede conectar con ComfyUI')
    }
  }

  // Get available checkpoints
  async getCheckpoints() {
    try {
      const response = await this.api.get('/object_info')
      const info = response.data
      
      // Find CheckpointLoaderSimple to get available checkpoints
      if (info.CheckpointLoaderSimple && info.CheckpointLoaderSimple.input) {
        const checkpointInput = info.CheckpointLoaderSimple.input.required.ckpt_name
        if (Array.isArray(checkpointInput)) {
          return checkpointInput[0] // Return the array of available checkpoints
        }
      }
      
      return []
    } catch (error) {
      console.error('Error getting checkpoints:', error)
      throw new Error('Error obteniendo modelos disponibles')
    }
  }

  // Verify if epicRealism is available
  async verifyEpicRealism() {
    try {
      const checkpoints = await this.getCheckpoints()
      const epicRealismVariants = checkpoints.filter(name => 
        name.toLowerCase().includes('epicrealism')
      )
      
      if (epicRealismVariants.length > 0) {
        return { found: true, name: epicRealismVariants[0] }
      }
      
      return { found: false, available: checkpoints }
    } catch (error) {
      return { found: false, error: error.message }
    }
  }

  // Basic workflow for text-to-image with dynamic checkpoint
  generateBasicWorkflow(prompt, negativePrompt = '', width = 512, height = 512, steps = 20, cfg = 7, checkpointName = 'epicRealism.safetensors') {
    return {
      "3": {
        "inputs": {
          "seed": Math.floor(Math.random() * 1000000000),
          "steps": steps,
          "cfg": cfg,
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
          "ckpt_name": checkpointName
        },
        "class_type": "CheckpointLoaderSimple",
        "_meta": {
          "title": "Load Checkpoint"
        }
      },
      "5": {
        "inputs": {
          "width": width,
          "height": height,
          "batch_size": 1
        },
        "class_type": "EmptyLatentImage",
        "_meta": {
          "title": "Empty Latent Image"
        }
      },
      "6": {
        "inputs": {
          "text": prompt,
          "clip": ["4", 1]
        },
        "class_type": "CLIPTextEncode",
        "_meta": {
          "title": "CLIP Text Encode (Prompt)"
        }
      },
      "7": {
        "inputs": {
          "text": negativePrompt || "bad quality, worst quality, low quality, blurry, pixelated, deformed, ugly",
          "clip": ["4", 1]
        },
        "class_type": "CLIPTextEncode",
        "_meta": {
          "title": "CLIP Text Encode (Negative)"
        }
      },
      "8": {
        "inputs": {
          "samples": ["3", 0],
          "vae": ["4", 2]
        },
        "class_type": "VAEDecode",
        "_meta": {
          "title": "VAE Decode"
        }
      },
      "9": {
        "inputs": {
          "filename_prefix": "GenFlow",
          "images": ["8", 0]
        },
        "class_type": "SaveImage",
        "_meta": {
          "title": "Save Image"
        }
      }
    }
  }

  // Queue a prompt for generation
  async queuePrompt(workflow) {
    try {
      const response = await this.api.post('/prompt', {
        prompt: workflow,
        client_id: this.generateClientId()
      })
      return response.data
    } catch (error) {
      console.error('Error queuing prompt:', error)
      throw new Error('Error al enviar prompt a ComfyUI')
    }
  }

  // Check queue status
  async getQueue() {
    try {
      const response = await this.api.get('/queue')
      return response.data
    } catch (error) {
      console.error('Error getting queue:', error)
      throw new Error('Error obteniendo estado de la cola')
    }
  }

  // Get generation history
  async getHistory(promptId = null) {
    try {
      const url = promptId ? `/history/${promptId}` : '/history'
      const response = await this.api.get(url)
      return response.data
    } catch (error) {
      console.error('Error getting history:', error)
      throw new Error('Error obteniendo historial')
    }
  }

  // Get generated image
  async getImage(filename, subfolder = '', type = 'output') {
    try {
      const response = await this.api.get('/view', {
        params: { filename, subfolder, type },
        responseType: 'blob'
      })
      return URL.createObjectURL(response.data)
    } catch (error) {
      console.error('Error getting image:', error)
      throw new Error('Error obteniendo imagen generada')
    }
  }

  // Generate image with progress tracking
  async generateImage(prompt, options = {}) {
    const {
      negativePrompt = '',
      width = 512,
      height = 512,
      steps = 20,
      cfg = 7,
      onProgress = () => {}
    } = options

    try {
      // 0. Verify and get the correct checkpoint name
      onProgress({ stage: 'checking', progress: 5 })
      const checkpointInfo = await this.verifyEpicRealism()
      let checkpointName = 'epicRealism.safetensors'
      
      if (checkpointInfo.found) {
        checkpointName = checkpointInfo.name
        console.log('Using checkpoint:', checkpointName)
      } else {
        console.warn('epicRealism not found, available models:', checkpointInfo.available)
        onProgress({ stage: 'warning', progress: 0, warning: 'epicRealism no encontrado, usando modelo por defecto' })
      }

      // 1. Create workflow
      const workflow = this.generateBasicWorkflow(prompt, negativePrompt, width, height, steps, cfg, checkpointName)
      
      // 2. Queue the prompt
      onProgress({ stage: 'queuing', progress: 10 })
      const queueResult = await this.queuePrompt(workflow)
      const promptId = queueResult.prompt_id

      // 3. Poll for completion
      onProgress({ stage: 'generating', progress: 20 })
      const result = await this.pollForCompletion(promptId, onProgress)

      // 4. Get the generated image
      onProgress({ stage: 'finalizing', progress: 90 })
      if (result.images && result.images.length > 0) {
        const imageData = result.images[0]
        const imageUrl = await this.getImage(imageData.filename, imageData.subfolder, imageData.type)
        
        onProgress({ stage: 'complete', progress: 100 })
        
        return {
          success: true,
          imageUrl,
          promptId,
          metadata: {
            prompt,
            negativePrompt,
            width,
            height,
            steps,
            cfg,
            seed: workflow["3"].inputs.seed,
            filename: imageData.filename
          }
        }
      } else {
        throw new Error('No se generó ninguna imagen')
      }

    } catch (error) {
      console.error('Error in generateImage:', error)
      onProgress({ stage: 'error', progress: 0, error: error.message })
      throw error
    }
  }

  // Poll for completion with progress updates
  async pollForCompletion(promptId, onProgress) {
    const maxAttempts = 120 // 10 minutes max
    let attempts = 0

    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000)) // Wait 5 seconds
      attempts++

      try {
        // Check queue to see if our prompt is still running
        const queue = await this.getQueue()
        const isInQueue = queue.queue_running.some(item => item[1] === promptId) ||
                         queue.queue_pending.some(item => item[1] === promptId)

        if (!isInQueue) {
          // Check history for results
          const history = await this.getHistory(promptId)
          if (history[promptId]) {
            const result = history[promptId]
            if (result.outputs) {
              // Find the SaveImage output
              for (const nodeId of Object.keys(result.outputs)) {
                const output = result.outputs[nodeId]
                if (output.images) {
                  return { images: output.images }
                }
              }
            }
          }
        } else {
          // Update progress based on position in queue
          const progress = Math.min(20 + (attempts * 2), 80)
          onProgress({ stage: 'generating', progress })
        }
      } catch (error) {
        console.error('Error polling for completion:', error)
      }
    }

    throw new Error('Timeout esperando la generación de la imagen')
  }

  // Generate a unique client ID
  generateClientId() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15)
  }

  // Test connection to ComfyUI
  async testConnection() {
    try {
      await this.getSystemStats()
      return { success: true, message: 'Conectado exitosamente a ComfyUI' }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}

// Create singleton instance
const comfyUIService = new ComfyUIService()

export default comfyUIService