import axios from 'axios';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY;

const instance = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${ACCESS_KEY}`,
  },
  params: {
    per_page: 12,
    orientation: 'landscape',
  },
});

export async function searchImages(query, page = 1) {
  try {
    const response = await instance.get('/search/photos', {
      params: { query, page },
    });

    console.log('API STATUS:', response.status);
    console.log('API DATA:', response.data);

    return response.data;
  } catch (error) {
    console.log('API ERROR:', error.response?.status);
    console.log('API MESSAGE:', error.response?.data);
    throw error;
  }
}
