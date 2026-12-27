import { useEffect, useState } from 'react';
import axios from 'axios';
import { quotesApi } from '../api/quotesApi';
import type { Quote } from '../model/types';

type QuoteRequest =
  | { type: 'daily' }
  | { type: 'random' }
  | { type: 'category'; category: string };

export function useQuotes() {
  const [quote, setQuote] = useState<Quote>();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState('');
  const [request, setRequest] = useState<QuoteRequest>({ type: 'daily' });

  useEffect(() => {
    const controller = new AbortController();

    const loadQuote = async () => {
      try {
        let result: Quote;
        if (request.type === 'daily') {
          result = await quotesApi.getQuoteOfDay(controller.signal);
        } else if (request.type === 'random') {
          result = await quotesApi.getRandomQuote(controller.signal);
        } else {
          result = await quotesApi.getQuoteByCategory(request.category, controller.signal);
        }
        if (controller.signal.aborted) return;
        setQuote(result);
        setStatus('success');
      } catch (error) {
        if (controller.signal.aborted || axios.isCancel(error)) return;
        setError(axios.isAxiosError(error)
          ? 'Не удалось загрузить цитату. Попробуйте ещё раз.'
          : error instanceof Error ? error.message : 'Не удалось загрузить цитату.');
        setStatus('error');
      }
    };

    void loadQuote();
    return () => controller.abort();
  }, [request]);

  const load = (nextRequest: QuoteRequest) => {
    setStatus('loading');
    setError('');
    setRequest(nextRequest);
  };

  return {
    quote,
    isQuoteOfDay: request.type === 'daily',
    status,
    error,
    getQuoteOfDay: () => load({ type: 'daily' }),
    getRandomQuote: () => load({ type: 'random' }),
    getQuoteByCategory: (category: string) => load({ type: 'category', category }),
  };
}
