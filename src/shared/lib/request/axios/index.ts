import Utils from '@/shared/lib/utils/utils'
import axios, { AxiosInstance } from 'axios'
import HttpLog from '../../console/httpLog'
import type {} from './axios.d.ts'

// 请求入参类型定义
interface RequestData {
	[key: string]: any
}

// 请求配置参数类型
interface RequestParams {
	url: string
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
	headers?: Record<string, string>
	data?: RequestData
	params?: Record<string, any>
	timeout?: number
	// 自定义请求唯一标识（用于手动取消）
	key?: string
	formData?: boolean
	signal?: AbortSignal
}

export interface RequestResult<D = unknown> {
	data: D
	cancel: (msg?: string) => void
	code: number
	request?: {
		url: string
		timestamp: number
	}
	requestKey: string
}

export type RequestResultPromise<D> = Promise<RequestResult<D>>

class RequestAxios {
	private static instance: RequestAxios

	private axiosInstance!: AxiosInstance
	// 存储请求取消控制器
	private requestCancelControllers = new Map<string, AbortController>()

	/**
	 * 获取单例实例
	 * @returns RequestAxios 单例
	 */
	public static getInstance(): RequestAxios {
		if (!RequestAxios.instance) {
			RequestAxios.instance = new RequestAxios()
		}
		return RequestAxios.instance
	}

	private constructor() {
		this.initAxiosInstance()
		this.initInterceptors()
	}

	private initAxiosInstance(): void {
		this.axiosInstance = axios.create({
			baseURL: process.env.BASEURL,
			timeout: 10000,
			headers: {
				'Content-Type': 'application/json;charset=UTF-8',
			},
			withCredentials: true,
		})
	}

	/**
	 * 初始化请求/响应拦截器（精简版，移除日志打印）
	 */
	private initInterceptors(): void {
		// 请求拦截器
		this.axiosInstance.interceptors.request.use(
			config => {
				HttpLog.recordLog(config._requestKey, {
					module: 'axios',
					action: 'request-interceptor-enter',
					detail: '进入请求拦截器，开始处理请求配置',
					requestUrl: config.url,
					requestMethod: config.method,
				})
				return config
			},
			error => {
				const requestKey =
					error.config?._requestKey ||
					error.config?.requestKey ||
					'unknown-axios-key'
				HttpLog.recordError(
					requestKey,
					new Error('请求拦截器处理失败'),
					'axios',
					'request-interceptor-fail'
				)
				return Promise.reject(error)
			}
		)

		// 响应拦截器
		this.axiosInstance.interceptors.response.use(
			response => {
				HttpLog.recordLog(response._requestKey, {
					module: 'axios',
					action: 'response-interceptor-enter',
					detail: '进入响应拦截器，开始处理响应数据',
					responseStatus: response.status,
					responseStatusText: response.statusText,
				})
				return response
			},
			error => {
				const requestKey =
					error.config?._requestKey ||
					error.config?.requestKey ||
					'unknown-axios-key'
				HttpLog.recordError(
					requestKey,
					new Error(`响应拦截器处理失败：${error.message}`),
					'axios',
					'response-interceptor-fail'
				)
				return Promise.reject(error)
			}
		)
	}

	/**
	 * 封装统一请求方法
	 * @param params 请求参数
	 * @returns 响应数据 Promise + 取消方法
	 */
	public async request<D = any>(
		params: RequestParams
	): RequestResultPromise<D> {
		// 请求唯一标识组装
		const autoRequestKey = `${params.method || 'GET'}_${
			params.url
		}_${JSON.stringify(params.data || params.params)}`
		const requestKey = params.key || autoRequestKey

		// 新增日志：请求方法 - 进入统一请求封装
		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'request-enter',
			detail: '进入统一请求方法，开始初始化请求配置',
			autoRequestKey,
			customKey: params.key,
		})

		const abortController = new AbortController()
		this.requestCancelControllers.set(requestKey, abortController)

		const cancel = (msg: string = '手动取消请求') => {
			if (this.requestCancelControllers.has(requestKey)) {
				HttpLog.recordLog(requestKey, {
					module: 'axios',
					action: 'request-cancel',
					detail: msg,
					requestKey,
				})
				abortController.abort(msg)
				this.requestCancelControllers.delete(requestKey)
			}
		}

		// 处理请求配置
		const requestConfig = this.handleRequestConfig(
			params,
			abortController.signal,
			requestKey
		)

		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'request-config-handled',
			detail: '请求配置处理完成，准备发起实际网络请求',
			formData: params.formData,
			timeout: requestConfig.timeout,
		})
		const promise = this.axiosInstance(requestConfig)
			.then((response: any) => {
				this.requestCancelControllers.delete(requestKey)
				HttpLog.recordLog(requestKey, {
					module: 'axios',
					action: 'request-response-success',
					detail: '网络请求成功，开始处理业务状态码',
					responseStatus: response.status,
					responseData: JSON.stringify(response.data),
				})
				this.handleBusinessCode(response.data)
				HttpLog.recordLog(requestKey, {
					module: 'axios',
					action: 'request-success',
					detail: '请求全流程处理完成，返回响应数据',
					requestKey,
				})
				return response.data as D
			})
			.catch((error: any) => {
				this.requestCancelControllers.delete(requestKey)
				const errorMsg = this.handleRequestError(error)
				HttpLog.recordError(
					requestKey,
					new Error(errorMsg),
					'axios',
					'request-fail'
				)
				HttpLog.recordError(requestKey, new Error(errorMsg))
				return Promise.reject(new Error(errorMsg))
			})

		const data = await promise

		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'request-return-result',
			detail: '请求初始化完成，返回Promise对象和取消方法',
			requestKey,
		})

		return {
			data: data,
			cancel,
			code: 0,
			requestKey,
			request: requestConfig,
		}
	}

	/**
	 * 处理请求配置
	 * @param params 原始请求参数
	 * @param signal 取消信号
	 * @returns 处理后的 Axios 请求配置
	 */
	private handleRequestConfig(
		params: RequestParams,
		signal: AbortSignal,
		requestKey: string
	): any {
		const {
			url,
			method = 'GET',
			headers,
			data,
			params: urlParams,
			timeout,
			formData,
		} = params

		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'request-config-enter',
			detail: '进入请求配置处理方法，开始解析原始请求参数',
			originalUrl: url,
			originalMethod: method,
			hasFormData: formData,
		})

		// 基础配置
		const requestConfig: any = {
			url,
			method,
			headers: Object.assign({}, this.axiosInstance.defaults.headers, headers),
			timeout: timeout || this.axiosInstance.defaults.timeout,
			signal,
			params: urlParams,
			data: data,
			requestKey,
			// 新增：挂载_requestKey，用于拦截器日志关联
			_requestKey: requestKey,
		}

		// 处理 formData 格式
		if (
			method !== 'GET' &&
			formData &&
			Utils.isObject(data) &&
			Utils.isExists(data)
		) {
			HttpLog.recordLog(requestKey, {
				module: 'axios',
				action: 'request-config-formdata',
				detail: '请求为非GET方法且需要FormData格式，开始转换请求数据',
				originalData: JSON.stringify(data),
			})
			const formDataObj = new FormData()
			Object.entries(data as any).forEach(([key, value]) => {
				if (Array.isArray(value) && value.length === 0) return
				if (Utils.isExists(value)) {
					formDataObj.append(key, value as any)
				}
			})
			requestConfig.data = formDataObj
			delete requestConfig.headers['Content-Type']

			HttpLog.recordLog(requestKey, {
				module: 'axios',
				action: 'request-config-formdata-success',
				detail: 'FormData格式转换完成，移除默认Content-Type请求头',
			})
		}

		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'request-config-handled',
			detail: '请求配置处理完成，返回最终Axios请求配置',
			finalMethod: requestConfig.method,
			finalTimeout: requestConfig.timeout,
		})

		return requestConfig
	}

	/**
	 * 业务状态码统一处理
	 * @param data 响应数据
	 */
	private handleBusinessCode(data: any): void {
		const requestKey = data?._requestKey || 'unknown-business-key'
		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'business-code-enter',
			detail: '进入业务状态码处理方法，开始校验响应数据',
			responseData: JSON.stringify(data),
		})

		// 业务失败判断
		if (data?.success === false) {
			const msg = Utils.isExists(data.msg)
				? `服务端错误:${decodeURIComponent(data.msg)}`
				: Utils.isExists(data.event)
				? `服务端错误:${data.event}`
				: '服务端错误'

			HttpLog.recordError(
				requestKey,
				new Error(msg),
				'axios',
				'business-code-fail'
			)
			throw new Error(msg)
		}

		// 权限/登录状态判断
		const responseCode = data?.code
		if ([10000, 401].includes(responseCode)) {
			HttpLog.recordError(
				requestKey,
				new Error('登录状态已过期，请重新登录'),
				'axios',
				'business-code-unauthorized'
			)
			throw new Error('登录状态已过期，请重新登录')
		}
		if (responseCode === 403) {
			HttpLog.recordError(
				requestKey,
				new Error('没有权限访问该资源'),
				'axios',
				'business-code-forbidden'
			)
			throw new Error('没有权限访问该资源')
		}

		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'business-code-success',
			detail: '业务状态码校验通过，无异常业务信息',
			responseCode,
		})
	}

	/**
	 * 统一错误处理（HTTP 状态码/取消请求/网络错误）
	 * @param error 错误对象
	 * @returns 格式化后的错误信息
	 */
	private handleRequestError(error: any): string {
		const requestKey =
			error.config?._requestKey ||
			error.config?.requestKey ||
			'unknown-error-key'
		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'request-error-enter',
			detail: '进入请求错误处理方法，开始解析错误类型',
			errorMessage: error.message,
		})

		// 取消请求错误（包括手动取消和装饰器重复拦截取消）
		if (axios.isCancel(error)) {
			HttpLog.recordLog(requestKey, {
				module: 'axios',
				action: 'request-error-canceled',
				detail: '请求已被取消，无需后续处理',
				cancelMsg: error.message || '无取消描述信息',
			})
			return error.message || '请求已取消'
		}

		// 网络错误/无响应
		if (!error.response) {
			HttpLog.recordError(
				requestKey,
				new Error(error.message || '网络异常，请检查网络连接'),
				'axios',
				'request-error-network'
			)
			return error.message || '网络异常，请检查网络连接'
		}

		// HTTP 状态码错误
		const { status } = error.response
		let errorMsg = ''
		switch (status) {
			case 401:
				errorMsg = '登录状态已过期，请重新登录'
				break
			case 403:
				errorMsg = '没有权限访问该资源'
				break
			case 404:
				errorMsg = `请求资源不存在（${status}）`
				break
			case 408:
				errorMsg = '请求超时，请稍后重试'
				break
			case 500:
				errorMsg = '服务端内部错误，请稍后重试'
				break
			case 502:
				errorMsg = '网关错误，请稍后重试'
				break
			case 503:
				errorMsg = '服务不可用，请稍后重试'
				break
			case 504:
				errorMsg = '网关超时，请稍后重试'
				break
			default:
				errorMsg = `请求失败（状态码：${status}）`
		}

		HttpLog.recordError(
			requestKey,
			new Error(errorMsg),
			'axios',
			`request-error-http-${status}`
		)

		return errorMsg
	}

	/**
	 * @param url 请求地址
	 * @param params URL 参数
	 * @param options 额外配置
	 * @returns 响应数据 Promise + 取消方法
	 */
	public get<D = any>(
		url: string,
		params?: Record<string, any>,
		options?: Omit<RequestParams, 'url' | 'method' | 'params'>
	): RequestResultPromise<D> {
		const tempRequestKey = `GET_${url}_${JSON.stringify(params)}`
		HttpLog.recordLog(tempRequestKey, {
			module: 'axios',
			action: 'get-request-enter',
			detail: '进入GET快捷请求方法，封装请求参数',
			requestUrl: url,
			requestParams: JSON.stringify(params),
		})
		return this.request<D>({
			url,
			method: 'GET',
			params,
			...options,
		})
	}

	/**
	 * @param url 请求地址
	 * @param data 请求体数据
	 * @param options 额外配置
	 * @returns 响应数据 Promise + 取消方法
	 */
	public post<D = any>(
		url: string,
		data?: RequestData,
		options?: Omit<RequestParams, 'url' | 'method' | 'data'>
	): RequestResultPromise<D> {
		const tempRequestKey = `POST_${url}_${JSON.stringify(data)}`
		HttpLog.recordLog(tempRequestKey, {
			module: 'axios',
			action: 'post-request-enter',
			detail: '进入POST快捷请求方法，封装请求参数',
			requestUrl: url,
			requestData: JSON.stringify(data),
		})
		return this.request<D>({
			url,
			method: 'POST',
			data,
			...options,
		})
	}

	/**
	 * 手动取消指定 key 的请求
	 * @param requestKey 请求唯一标识
	 * @param msg 取消提示信息
	 */
	public cancelRequestByKey(requestKey: string, msg?: string): void {
		HttpLog.recordLog(requestKey, {
			module: 'axios',
			action: 'cancel-request-by-key-enter',
			detail: '进入手动取消指定请求方法，开始查找取消控制器',
			requestKey,
			cancelMsg: msg || `取消指定请求：${requestKey}`,
		})
		const controller = this.requestCancelControllers.get(requestKey)
		if (controller) {
			HttpLog.recordLog(requestKey, {
				module: 'axios',
				action: 'cancel-request-by-key-execute',
				detail: '找到取消控制器，执行请求取消操作',
				requestKey,
				cancelMsg: msg || `取消指定请求：${requestKey}`,
			})
			controller.abort(msg || `取消指定请求：${requestKey}`)
			this.requestCancelControllers.delete(requestKey)
			HttpLog.recordLog(requestKey, {
				module: 'axios',
				action: 'cancel-request-by-key-success',
				detail: '指定请求取消成功，已移除取消控制器',
				requestKey,
			})
		} else {
			HttpLog.recordLog(requestKey, {
				module: 'axios',
				action: 'cancel-request-by-key-not-found',
				detail: '未找到对应请求的取消控制器，取消操作失败',
				requestKey,
			})
		}
	}
}

const requestAxios = RequestAxios.getInstance()

export { requestAxios }
