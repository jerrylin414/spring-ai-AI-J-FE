import axios from 'axios'

const client = axios.create({
  baseURL: '/api/je',
  timeout: 30000,
})

// 请求拦截器
client.interceptors.request.use(
  config => {
    // 可在此添加 token、loading 状态等
    console.log(`[API] ${config.method?.toUpperCase()} ${config.baseURL || ''}${config.url}`)
    return config
  },
  error => {
    console.error('[API] 请求错误:', error.message)
    return Promise.reject(error)
  }
)

// 响应拦截器
client.interceptors.response.use(
  response => {
    const { data } = response
    // 后端业务状态码校验（code !== 200 视为业务错误）
    if (data && typeof data === 'object' && 'code' in data && data.code !== 200) {
      console.warn(`[API] 业务错误 code=${data.code}:`, data.message)
      return Promise.reject(new Error(data.message || '请求失败'))
    }
    return response
  },
  error => {
    if (error.response) {
      const { status, data } = error.response
      // HTTP 状态码处理
      switch (status) {
        case 401:
          console.error('[API] 未授权 (401)，请重新登录')
          // 可在此触发登出或跳转登录页
          break
        case 403:
          console.error('[API] 无权限 (403)')
          break
        case 404:
          console.error('[API] 资源不存在 (404)')
          break
        case 500:
          console.error('[API] 服务器错误 (500)')
          break
        default:
          console.error(`[API] HTTP 错误 ${status}:`, data?.message || error.message)
      }
    } else if (error.request) {
      console.error('[API] 网络错误，服务器无响应')
    } else {
      console.error('[API] 请求配置错误:', error.message)
    }
    return Promise.reject(error)
  }
)

export default client
