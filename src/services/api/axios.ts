// import axios from 'axios';
// import Config from 'react-native-config';

// const api = axios.create({
//   baseURL: Config.TMDB_BASE_URL,
//   timeout: 15000,
//   headers: {
//     Accept: 'application/json',
//   },
// });

// export default api;

import axios from 'axios';
import {API} from '@/config/api';

const api = axios.create({
  baseURL: API.BASE_URL,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
});

export default api;