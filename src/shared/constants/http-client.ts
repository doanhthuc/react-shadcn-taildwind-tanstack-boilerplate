import axios from 'axios';

import { API_BASE_URL } from '@/shared/constants';

export const httpClient = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 15_000,
});
