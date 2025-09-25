import axios, { AxiosError, AxiosResponse } from "axios";

const axiosClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.example.com",
    timeout: 10000
});

axiosClient.interceptors.response.use(
    (response: AxiosResponse) => { return response; },
    (error: AxiosError) => {
        if (error.response?.status === 401 || error.response?.status === 403) {
            window.location.href = '/login';
            localStorage.clear();
        } else {
            return Promise.reject(error);
        }
    }
);

export default axiosClient;