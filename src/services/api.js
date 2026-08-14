import axios from 'axios';

const API_BASE_URL = "https://chiselled-doziest-caitlyn.ngrok-free.dev";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true', // 👈 Ngrok चा warning page बायपास करण्यासाठी हे आवश्यक आहे
  },
});

// Request Interceptor: Attach JWT Token automatically
api.interceptors.request.use(
  (config) => {
    // खात्री करा की ngrok हेडर प्रत्येक रिक्वेस्टमध्ये जात आहे
    config.headers['ngrok-skip-browser-warning'] = 'true';

    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global Error Handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (
        window.location.pathname !== '/login' &&
        window.location.pathname !== '/register' &&
        window.location.pathname !== '/'
      ) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(
      error.response?.data?.message || error.message || 'Server error occurred'
    );
  }
);

export default api;