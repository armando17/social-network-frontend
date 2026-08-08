export interface ApiError {
  status: number
  code: string
  message: string
  timestamp?: string
  errors?: Record<string, string>
}