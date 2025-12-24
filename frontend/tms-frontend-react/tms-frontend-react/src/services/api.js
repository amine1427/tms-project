import axios from 'axios';

export const api = axios.create({
  // URLs relatives: Vite proxy gère /api -> http://localhost:8080 (Gateway)
  timeout: 15000,
});

export async function getWithFallback(urls, config) {
  const tried = [];
  let lastError = null;

  for (const url of urls) {
    if (!url) continue;
    try {
      const res = await api.get(url, config);
      return { ...res, usedUrl: url, tried };
    } catch (e) {
      tried.push(url);
      lastError = e;
      // si c’est 404, on tente l’URL suivante
      // si c’est autre chose (500/timeout), on tente aussi (ça ne casse rien)
    }
  }

  const msg = lastError?.response?.status
      ? `HTTP ${lastError.response.status}`
      : (lastError?.message || 'Erreur réseau');

  const err = new Error(msg);
  err.tried = tried;
  err.original = lastError;
  throw err;
}

// JWT (optionnel plus tard)
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });
