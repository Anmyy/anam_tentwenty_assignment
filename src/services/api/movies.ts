import api from './axios';
import {API} from '@/config/api';
import {ENDPOINTS} from './endpoints';
import {UpcomingMoviesResponse} from '@/types/movie';

export const getUpcomingMovies = async () => {
  const {data} = await api.get<UpcomingMoviesResponse>(
    ENDPOINTS.upcoming,
    {
      params: {
        api_key: API.API_KEY,
      },
    },
  );

  return data.results;
};