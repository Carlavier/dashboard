import { AxiosResponse } from 'axios';
import { makeRequest } from './requestBuilder';
import { RequestOptions } from './type';

export type RequestBody = Record<string, unknown> | FormData;
type RequestMethod = (
    config: RequestOptions
) => (url: string, body?: RequestBody) => Promise<AxiosResponse['data']>;

export interface ApiWrapper {
    get: RequestMethod;
    post: RequestMethod;
    patch: RequestMethod;
    put: RequestMethod;
    delete: RequestMethod;
}

export const api: ApiWrapper = {
    get: (config) => async (endpoint: string) => {
        return makeRequest({ method: 'GET', url: endpoint }, config);
    },
    post: (config) => async (endpoint: string, body?: RequestBody) => {
        return makeRequest({ method: 'POST', url: endpoint, body }, config);
    },
    patch: (config) => async (endpoint: string, body?: RequestBody) => {
        return makeRequest({ method: 'PATCH', url: endpoint, body }, config);
    },
    put: (config) => async (endpoint: string, body?: RequestBody) => {
        return makeRequest({ method: 'PUT', url: endpoint, body }, config);
    },
    delete: (config) => async (endpoint: string, body?: RequestBody) => {
        return makeRequest({ method: 'DELETE', url: endpoint, body }, config);
    },
};

export * from './type';
