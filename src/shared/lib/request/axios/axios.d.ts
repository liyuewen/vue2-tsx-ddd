import type { AxiosRequestConfig } from 'axios'

declare module 'axios' {
	interface AxiosRequestConfig<D = any> {
		_requestKey?: string
	}
	interface AxiosResponse<D = any> {
		_requestKey?: string
	}
}
