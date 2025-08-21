import { useState, useCallback } from 'react';
import axios from 'axios';

interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T>(url: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE', body?: any) => {
  const [response, setResponse] = useState<ApiResponse<T>>({ data: null, loading: false, error: null });

  const execute = useCallback(async () => {
    setResponse({ data: null, loading: true, error: null });
    try {
      const result = await axios({ url, method, data: body });
      setResponse({ data: result.data, loading: false, error: null });
    } catch (err) {
      setResponse({ data: null, loading: false, error: 'API request failed' });
    }
  }, [url, method, body]);

  return { ...response, execute };
};