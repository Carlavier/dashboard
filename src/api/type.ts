export interface Config {
    api: {
        authUrl: string;
    };
    withCredentials: boolean;
}

export interface RequestOptions {
    urlKey: 'authUrl';
    headers?: Record<string, string>;
}

export interface RequestData {
    method: string;
    url: string;
    body?: Record<string, unknown> | FormData;
}
