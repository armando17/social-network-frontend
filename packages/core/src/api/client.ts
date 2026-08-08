import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios'

import type { ApiError } from '../domain'

type TokenProvider =
  () => string | null | Promise<string | null>

let tokenProvider: TokenProvider = () => null

export const apiClient: AxiosInstance =
  axios.create({
    headers: {
      'Content-Type': 'application/json',
    },
  })

export interface ApiClientConfig {
  baseUrl: string
  getToken?: TokenProvider
}

export function configureApiClient({
  baseUrl,
  getToken,
}: ApiClientConfig): void {
  apiClient.defaults.baseURL = baseUrl

  if (getToken) {
    tokenProvider = getToken
  }
}

apiClient.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ) => {
    const token = await tokenProvider()

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`
    }

    return config
  },
)

export function getApiError(
  error: unknown,
): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosError =
      error as AxiosError<ApiError>

    if (axiosError.response?.data) {
      return axiosError.response.data
    }

    return {
      status:
        axiosError.response?.status ?? 500,
      code: 'NETWORK_ERROR',
      message:
        axiosError.message ||
        'No fue posible comunicarse con el servidor',
    }
  }

  return {
    status: 500,
    code: 'UNKNOWN_ERROR',
    message:
      error instanceof Error
        ? error.message
        : 'Ocurrió un error inesperado',
  }
}