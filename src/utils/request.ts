import { QueryClient } from "@tanstack/react-query";
import { minutesToMs } from "@utils/number.ts";
import { message } from "antd";
import axios, {
  AxiosError,
  AxiosHeaders,
  AxiosProgressEvent,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

interface BaseDataParams {
  overrideError?: boolean;
  signal?: AbortSignal;
  uri: URI;
}

export interface FetchDataParams<T> extends BaseDataParams {
  params?: T;
}

export interface DeleteDataParams<T> extends BaseDataParams {
  data?: T;
}

export interface PatchDataParams<T> extends BaseDataParams {
  data: T;
}

export interface PostDataParams<T> extends BaseDataParams {
  data?: T;
  onUploadProgress?: (progress: number) => void;
}

export interface PutDataParams<T> extends BaseDataParams {
  data?: T;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Accept: "application/json",
    "content-type": "application/json",
  },
  timeout: minutesToMs(2),
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (config.params) {
      for (const item in config.params) {
        if (item === null) {
          delete config.params[item];
        }
      }
    }
    if (!config.headers) {
      config.headers = new AxiosHeaders();
    }

    config.headers.set("X-KT-Timestamp", String(Date.now()));
    config.headers.set("X-KT-Debug", "0");

    return config;
  },
  (error) => {
    return Promise.reject(new AxiosError(error));
  }
);

request.interceptors.response.use(
  (response: AxiosResponse) => {
    switch (response.status) {
      case 200:
      case 201:
      case 204:
        return response;
    }
    return Promise.reject(new Error(response.data.message));
  },
  (error) => {
    console.log("ERRO YANG DITERIMA:", error);
    return Promise.reject(error);
  }
);

const handleOnSuccess = <T>(response: AxiosResponse<T>) => response.data;

const handleOnError = <T>(e: AxiosError<T>, overrideError?: boolean) => {
  switch (e?.status) {
    case 400:
    case 403:
    case 500:
    case 404:
      if (!overrideError) message.error(e.message);
      break;
    default:
      break;

      throw e.response;
  }
};

const AXIOS_CONFIG: AxiosRequestConfig = {
  headers: { "Content-Type": "application/json" },
  paramsSerializer: {
    indexes: true,
  },
  withCredentials: true,
} as const;

export const fetchData = <T, D = unknown>({
  overrideError,
  params,
  signal,
  uri,
}: FetchDataParams<D>) =>
  request
    .get<T>(uri, { ...AXIOS_CONFIG, params, signal })
    .then(handleOnSuccess<T>)
    .catch((e) => {
      console.log("CATCH!", e);
      handleOnError(e, overrideError);
      throw e;
    });

export const postData = <T, D = unknown>({
  data,
  onUploadProgress,
  signal,
  uri,
}: PostDataParams<D>) =>
  request
    .post<T>(uri, data, {
      onUploadProgress: ({ loaded, total }: AxiosProgressEvent) => {
        if (total) onUploadProgress?.(Math.round((loaded * 100) / total));
      },
      signal,
      withCredentials: true,
    })
    .then(handleOnSuccess<T>);

export const putData = <T, D = unknown>({
  data,
  signal,
  uri,
}: PutDataParams<D>) =>
  request
    .put<T>(uri, data, { ...AXIOS_CONFIG, signal })
    .then(handleOnSuccess<T>);

export const deleteData = <T, D = unknown>({
  data,
  signal,
  uri,
}: DeleteDataParams<D>) =>
  request
    .delete<T>(uri, { ...AXIOS_CONFIG, data, signal })
    .then(handleOnSuccess<T>);
