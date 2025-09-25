import { AxiosError, AxiosPromise, AxiosRequestConfig, AxiosResponse } from "axios";
import axiosClient from "./axiosClient";
import { RequestOptions, RequestData } from "./type";
import { apiConfig } from "./config";
import { getCsrfToken } from "@/helpers/getCsrfToken";

const buildRequest = (request: RequestData, configData: RequestOptions) => {
    const { body, method, url } = request;
    const { urlKey, headers } = configData;
    const api = apiConfig.api;
    const csrfToken = getCsrfToken();
    const contentType = body instanceof FormData ? 'multipart/form-data' : 'application/json';
    const defaultHeaders = {
        'content-type': contentType,
        'X-CSRF-Token': csrfToken,
    };

    const apiUrl = api[urlKey];
    const requestConfig: AxiosRequestConfig = {
        baseURL: apiUrl,
        data: body,
        headers: { ...headers, ...defaultHeaders },
        method,
        url,
        withCredentials: apiConfig.withCredentials,
    };

    return requestConfig;
};

export const makeRequest = async (
    request: RequestData,
    configData: RequestOptions
) => {
    const requestConfig = buildRequest(request, configData);

    return new Promise((resolve, reject) => {
        const axiosRequest: AxiosPromise = axiosClient(requestConfig);
        axiosRequest
            .then((response: AxiosResponse) => resolve(response.data))
            .catch((error: AxiosError) => {
                reject(error);
            });
    });
};