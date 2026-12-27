import axios from 'axios';
import type { Quote } from '../model/types';

class QuotesApi {
  private client = axios.create({ baseURL: '/api', timeout: 15000 });

  private async getQuote(path: string, category?: string, signal?: AbortSignal): Promise<Quote> {
    const { data } = await this.client.get<Quote[]>(path, {
      signal,
      params: category && category !== 'all' ? { categories: category } : undefined,
    });
    const quote = Array.isArray(data) ? data[0] : undefined;
    if (!quote || typeof quote.quote !== 'string' || typeof quote.author !== 'string') {
      throw new Error('Цитата не найдена');
    }
    return { ...quote, categories: quote.categories ?? [] };
  }

  getQuoteOfDay(signal?: AbortSignal) {
    return this.getQuote('/quoteoftheday', undefined, signal);
  }

  getRandomQuote(signal?: AbortSignal) {
    return this.getQuote('/randomquotes', undefined, signal);
  }

  getQuoteByCategory(category: string, signal?: AbortSignal) {
    return this.getQuote('/quotes', category, signal);
  }
}

export const quotesApi = new QuotesApi();
