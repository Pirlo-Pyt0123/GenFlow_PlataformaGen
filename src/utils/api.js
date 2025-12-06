import axios from 'axios'

// Create an axios instance with default configuration
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // Example API
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here
    // config.headers.Authorization = `Bearer ${token}`
    console.log('Request sent:', config)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('Response received:', response)
    return response
  },
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export default api