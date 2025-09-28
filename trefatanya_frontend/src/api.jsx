import axios from 'axios';

// Létrehozunk egy axios példányt az alapértelmezett beállításainkkal
const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1'
});

// Request Interceptor: Ez a funkció minden kérés elküldése ELŐTT lefut
api.interceptors.request.use(
  (config) => {
    // Itt szerezzük be a tokent. A leggyakoribb, hogy a localStorage-ben van tárolva.
    // Győződj meg róla, hogy a 'jwt_token' kulcs helyes!
    const token = localStorage.getItem('token');

    if (token) {
      // Ha van token, hozzáadjuk a kérés fejlécéhez
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config; // Visszaadjuk a (módosított) konfigurációt
  },
  (error) => {
    // Hibakezelés
    return Promise.reject(error);
  }
);

export default api;