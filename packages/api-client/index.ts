import { HttpClient } from 'http-client'
import { notFound } from 'next/navigation'

export type NextFetchOptions = {
  tags?: string[]
  revalidate?: number
}

export class ApiClient {
  private readonly _baseUrl: string
  private readonly _httpClient: HttpClient

  constructor() {
    this._baseUrl = (process.env.WEB_APP_URL as string) ?? ''
    this._httpClient = new HttpClient(this._baseUrl)
  }

  async get<T>(url: string, options?: NextFetchOptions): Promise<T> {
    const response = await this._httpClient.sendRequest({
      path: `api/${url}`,
      method: 'GET',
      next: options
        ? {
            tags: options.tags,
            revalidate: options.revalidate,
          }
        : undefined,
    })

    if (!response.ok) {
      notFound()
    }

    const result = (await response.json()) as T

    return result
  }

  async post<T, U>(url: string, body: U): Promise<T> {
    const response = await this._httpClient.sendRequest({
      path: `api/${url}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body,
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    const contentType = response.headers.get('Content-Type') || ''

    if (contentType.includes('application/json')) {
      return (await response.json()) as T
    } else {
      return (await response.blob()) as T
    }
  }
}
