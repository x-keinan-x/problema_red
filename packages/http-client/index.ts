
interface NextFetchOptions {
  tags?: string[];
  revalidate?: number;
}

interface SendRequestArgs {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: { [key: string]: string };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any;
  cache?: RequestCache | undefined;
  next?: NextFetchOptions;
}

interface SendFormDataRequestArgs {
  path: string;
  method: 'POST' | 'PUT';
  headers?: { [key: string]: string };
  body: FormData;
}

export class HttpClient {
  private baseUrl;
  private defaultHeaders;

  constructor(baseUrl?: string, headers?: { [key: string]: string }) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = headers;
  }

  sendRequest = async (args: SendRequestArgs) => {
    const { path, method, headers, body, cache, next } = args;

    const url = this.getUrl(path);

    const formattedBody = this.getBody(body);

    const fetchOptions: RequestInit & { next?: NextFetchOptions } = {
      method,
      headers: { ...this.defaultHeaders, ...headers },
      body: formattedBody,
      cache,
    };

    if (next) {
      fetchOptions.next = next;
    }

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      let errorResponse;
      try {
        errorResponse = await response.json();
      } catch {
        errorResponse = response.statusText;
      }

      const errorMessage =
        typeof errorResponse === 'object' && errorResponse.detail
          ? errorResponse.detail
          : typeof errorResponse === 'object'
            ? JSON.stringify(errorResponse)
            : errorResponse;
      throw new Error(errorMessage);
    }

    return response;
  };

  sendFormDataRequest = async (args: SendFormDataRequestArgs) => {
    const { path, method, headers, body } = args;

    const url = this.getUrl(path);

    const response = await fetch(url, {
      method,
      headers: { ...this.defaultHeaders, ...headers },
      body,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to send form data request to ${url}: ${errorText}`);
    }

    return response;
  };

  private getUrl(path: string) {
    if (this.baseUrl) {
      return new URL(path, this.baseUrl).href;
    }

    return path.startsWith('/') ? path : `/${path}`;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private getBody(body: any) {
    if (body instanceof URLSearchParams) {
      return body.toString();
    } else if (body) {
      return JSON.stringify(body);
    }

    return undefined;
  }
}
