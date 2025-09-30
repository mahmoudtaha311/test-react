import axios from 'axios'

// إنشاء axios instance مع الإعدادات للـ Netlify Proxy
const api = axios.create({
  // ✅ مهم جداً: relative path عشان الـ Netlify proxy يشتغل
  baseURL: '/api',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
})

// معالجة محسنة للأخطاء
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error(`API Error ${error.response.status}:`, error.response.data)
    } else if (error.request) {
      // Network error
      console.error('Network Error:', error.message)
    } else {
      // Other error
      console.error('Request Error:', error.message)
    }
    return Promise.reject(error)
  },
)

// ✅ دالة Countries محسنة للـ Netlify
export const fetchCountrys = async () => {
  try {
    // دي هتبقى /api/PvTargetLTCountry/GetAllByFilter
    // Netlify هيحولها لـ http://target-acadmi.runasp.net/api/PvTargetLTCountry/GetAllByFilter
    const response = await api.get('/PvTargetLTCountry/GetAllByFilter')
    return response.data
  } catch (error) {
    console.error('Error fetching countries:', error)
    throw error
  }
}

// ✅ مثال لدوال API تانية
export const fetchContactTypes = async () => {
  try {
    const response = await api.get('/PvTargetLTContactType/GetAllByFilter')
    return response.data
  } catch (error) {
    console.error('Error fetching contact types:', error)
    throw error
  }
}

// ✅ مثال لـ POST request
export const createCountry = async (countryData) => {
  try {
    const response = await api.post('/PvTargetLTCountry/Create', countryData)
    return response.data
  } catch (error) {
    console.error('Error creating country:', error)
    throw error
  }
}

// ✅ مثال لـ PUT request
export const updateCountry = async (id, countryData) => {
  try {
    const response = await api.put(`/PvTargetLTCountry/Update/${id}`, countryData)
    return response.data
  } catch (error) {
    console.error('Error updating country:', error)
    throw error
  }
}

// ✅ مثال لـ DELETE request
export const deleteCountry = async (id) => {
  try {
    const response = await api.delete(`/PvTargetLTCountry/Delete/${id}`)
    return response.data
  } catch (error) {
    console.error('Error deleting country:', error)
    throw error
  }
}

export default api
