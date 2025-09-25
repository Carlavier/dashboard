import { Config } from "./type";
import devConfig from './dev';

const defaultConfig: Config = {
    api: {
        authUrl: 'https://api.example.com/auth',
    },
    withCredentials: false
};

export const apiConfig = process.env.NODE_ENV === 'development' ? devConfig : defaultConfig;
