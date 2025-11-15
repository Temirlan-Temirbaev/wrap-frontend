export const apiInstance = async <T>({
  url,
  method,
  params,
  data,
  headers,
  signal,
}: {
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  params?: string[][] | Record<string, string> | string | URLSearchParams;
  data?: BodyType<unknown>;
  signal?: AbortSignal;
  headers?: HeadersInit;
  responseType?: string;
}): Promise<T> => {
  let token: string | null = null;
  
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('wrap-token');
  }

  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL || "localhost:3000"}${url}` + (params ? `?${new URLSearchParams(params)}` : ''),
    {
      method,
      headers: {
        ...defaultHeaders,
        ...headers,
      },
      signal,
      ...(data ? { body: JSON.stringify(data) } : {}),
    }
  );

  return response.json();
};

export default apiInstance;

export type BodyType<BodyData> = BodyData;