import axios, { type AxiosError } from 'axios'

interface ErrorBody {
  reason?: string
}

export class HttpError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

export const http = axios.create({
  timeout: 12_000,
  headers: { Accept: 'application/json' },
})

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorBody>) => {
    const status = error.response?.status
    const reason = error.response?.data?.reason
    const message = reason || error.message || 'Request failed'
    return Promise.reject(new HttpError(message, status))
  },
)
