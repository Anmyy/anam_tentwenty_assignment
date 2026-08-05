import axios from 'axios';
import { API } from '@/config/api';

export const getMovieTrailer = async (movieId: number) => {
  const { data } = await axios.get(
    `${API.BASE_URL}/movie/${movieId}/videos`,
    {
      params: {
        api_key: API.API_KEY,
      },
    },
  );

  const trailer = data.results.find(
    (video: any) =>
      video.site === 'YouTube' &&
      video.type === 'Trailer',
  );

  return trailer;
};