import api from '@/services/api/axios';
import {API} from '@/config/api';

export const getMovieDetails = async (
    movieId: number,
) => {
    const {data} = await api.get(
        `/movie/${movieId}`,
        {
            params: {
                api_key: API.API_KEY,
            },
        },
    );

    return data;
};

export const getMovieImages = async (
    movieId: number,
) => {
    const {data} = await api.get(
        `/movie/${movieId}/images`,
        {
            params: {
                api_key: API.API_KEY,
            },
        },
    );

    return data;
};