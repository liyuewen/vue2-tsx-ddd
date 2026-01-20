import HttpLog from '@/shared/lib/console/httpLog'
import { RequestResultPromise } from '../../axios'
import {
	METADATA_KEYS,
	generateRequestKey,
	GLOBAL_CANCEL_MAP,
	GLOBAL_CACHE_MAP,
	GLOBAL_DEBOUNCE_MAP,
	GLOBAL_THROTTLE_MAP,
} from '../utils/decoratorUtils'
import 'reflect-metadata'

// 修正：拼写错误 GLOBAL_DEBOUNCE_MAP/GLOBAL_THROTTLE_MAP（保持与你的变量命名一致）
interface ExecuteRequestCoreParams {
	/** Service实例的this */
	ctx: Record<string, any>
	/** 内部请求唯一标识（用于取消重复请求、缓存、防抖、节流的唯一key） */
	requestKey: string
	/** 是否需要启用取消重复请求功能（由@Cancelable装饰器标记） */
	needCancel: boolean
	/** 是否需要启用缓存功能（由@Cache装饰器标记） */
	needCache: boolean
	/** 缓存配置项（包含缓存有效期，由@Cache装饰器传递） */
	cacheConfig: {
		/** 缓存有效期（单位：ms，默认5分钟=300000ms） */
		expireTime: number
	}
	/** 原始方法 */
	originalMethod: (...args: any[]) => Promise<RequestResultPromise<any>>
	/** 原始方法的入参 */
	args: any[]
}

/**
 * 请求装饰器
 */
export function Request() {
	return function (
		target: any,
		methodName: string,
		descriptor: PropertyDescriptor
	) {
		const originalMethod = descriptor.value

		descriptor.value = async function (
			this: Record<string, any>,
			...args: any[]
		) {
			const needCancel =
				Reflect.getMetadata(METADATA_KEYS.NEED_CANCEL, target, methodName) ||
				false
			const needCache =
				Reflect.getMetadata(METADATA_KEYS.NEED_CACHE, target, methodName) ||
				false
			const needDebounce =
				Reflect.getMetadata(METADATA_KEYS.NEED_DEBOUNCE, target, methodName) ||
				false
			const needThrottle =
				Reflect.getMetadata(METADATA_KEYS.NEED_THROTTLE, target, methodName) ||
				false

			// 增强功能配置
			const cacheConfig = Reflect.getMetadata(
				METADATA_KEYS.CACHE_CONFIG,
				target,
				methodName
			) || { expireTime: 300000 }
			const debounceConfig = Reflect.getMetadata(
				METADATA_KEYS.DEBOUNCE_CONFIG,
				target,
				methodName
			) || { delay: 300 }
			const throttleConfig = Reflect.getMetadata(
				METADATA_KEYS.THROTTLE_CONFIG,
				target,
				methodName
			) || { interval: 500 }

			// 生成请求唯一标识
			const requestKey = generateRequestKey(
				methodName,
				// 请求标识，目前是函数体内部去处理具体请求，所以这边用标识符代替
				'REQUEST',
				args
			)

			// 组装完整执行参数
			const executeParams = {
				ctx: this,
				requestKey,
				needCancel,
				needCache,
				cacheConfig,
				originalMethod,
				args,
			}

			// 封装执行函数
			const run = () => executeRequestCore(executeParams)

			// 防抖功能
			if (needDebounce) {
				return new Promise((resolve, reject) => {
					if (GLOBAL_DEBOUNCE_MAP.has(requestKey)) {
						clearTimeout(GLOBAL_DEBOUNCE_MAP.get(requestKey)!)
						GLOBAL_DEBOUNCE_MAP.delete(requestKey)
					}
					const timer = setTimeout(async () => {
						try {
							const result = await run()
							resolve(result)
						} catch (err) {
							reject(err)
						} finally {
							GLOBAL_DEBOUNCE_MAP.delete(requestKey)
						}
					}, debounceConfig.delay)
					GLOBAL_DEBOUNCE_MAP.set(requestKey, timer)

					setTimeout(() => {
						if (GLOBAL_DEBOUNCE_MAP.has(requestKey)) {
							clearTimeout(timer)
							GLOBAL_DEBOUNCE_MAP.delete(requestKey)
							reject(
								new Error(`防抖请求超时 [${requestKey}]`)
							)
						}
					}, debounceConfig.delay * 2)
				})
			}

			// 节流功能
			if (needThrottle) {
				const lastExecuteTime = GLOBAL_THROTTLE_MAP.get(requestKey) || 0
				const now = Date.now()
				if (now - lastExecuteTime < throttleConfig.interval) {
					return Promise.resolve({ data: null, cancel: () => {} })
				}
				GLOBAL_THROTTLE_MAP.set(requestKey, now)
			}

			const result = await run()
			return result
		}

		return descriptor
	}
}

/**
 * 核心执行函数
 * @param params 执行参数
 * @returns Promise<请求结果>
 */
async function executeRequestCore(params: ExecuteRequestCoreParams) {
	const {
		ctx,
		requestKey,
		needCancel,
		needCache,
		cacheConfig,
		originalMethod,
		args,
	} = params

	try {

		const wrappedCancel = (msg?: string) => {
			if (GLOBAL_CANCEL_MAP.get(requestKey) === wrappedCancel) {
				requestResult.cancel(msg)
				GLOBAL_CANCEL_MAP.delete(requestKey)
			}
		}

		// 取消重复请求逻辑
		if (needCancel) {
			const cancelFunc = GLOBAL_CANCEL_MAP.get(requestKey)
			if (typeof cancelFunc === 'function') {
				// 改造：统一为结构化日志格式（module/action/detail）
				HttpLog.recordLog(requestKey, {
					module: 'request-decorator',
					action: 'cancel-duplicate-request',
					detail: '装饰器中开始拦截重复请求',
					requestKey,
				})
				cancelFunc(`拦截重复请求`)
				GLOBAL_CANCEL_MAP.delete(requestKey)
			}
		}

		// 缓存逻辑
		if (needCache) {
			const cachedData = GLOBAL_CACHE_MAP.get(requestKey)
			if (
				cachedData &&
				typeof cachedData === 'object' &&
				Date.now() < cachedData.expireTime
			) {
				// 改造：统一为结构化日志格式
				HttpLog.recordLog(cachedData.requestKey, {
					module: 'request-decorator',
					action: 'cache-hit',
					detail: `命中缓存`,
					cacheKey: requestKey,
					targetRequestKey: cachedData.requestKey,
				})
				return {
					data: cachedData.data?.data || cachedData.data,
					requestKey: cachedData.requestKey,
					cancel: () => {},
				}
			} else {
				// 改造：统一为结构化日志格式
				HttpLog.recordLog(requestKey, {
					module: 'request-decorator',
					action: 'cache-miss',
					detail: `未命中缓存，发起请求`,
					requestKey,
				})
			}
		}

		const requestResult = await originalMethod.apply(ctx, args).finally(() => {
			if (GLOBAL_CANCEL_MAP.get(requestKey) === wrappedCancel) {
				GLOBAL_CANCEL_MAP.delete(requestKey)
			}
		})

		// if (
		// 	!requestResult ||
		// 	typeof requestResult.cancel !== 'function' ||
		// 	!requestResult.promise ||
		// 	typeof requestResult.promise.then !== 'function'
		// ) {
		// 	const msg = `原始方法返回值格式错误，需返回 { promise: Promise, cancel: Function }`
		// 	// 改造：统一为结构化错误日志格式
		// 	HttpLog.recordError(
		// 		requestKey,
		// 		new Error(msg),
		// 		'request-decorator',
		// 		'request-validate-fail'
		// 	)
		// 	throw new Error(msg)
		// }

		// 绑定取消方法到实例
		const cancelMethodName = `${originalMethod.name}Cancel`
		ctx[cancelMethodName] = requestResult.cancel

		// 存储取消函数
		if (needCancel) {
			// 改造：统一为结构化日志格式
			HttpLog.recordLog(requestKey, {
				module: 'request-decorator',
				action: 'save-cancel-function',
				detail: '保存取消函数',
				requestKey,
				cancelMethodName,
			})

			GLOBAL_CANCEL_MAP.set(requestKey, wrappedCancel)
			ctx[cancelMethodName] = wrappedCancel
		}

		// 缓存结果
		if (needCache) {
			GLOBAL_CACHE_MAP.set(requestKey, {
				data: requestResult.data,
				requestKey: requestResult.requestKey,
				expireTime: Date.now() + cacheConfig.expireTime,
			})
			clearExpiredCache(requestKey)
			// 改造：统一为结构化日志格式
			HttpLog.recordLog(requestKey, {
				module: 'request-decorator',
				action: 'cache-save-result',
				detail: `缓存请求结果，有效期至：${new Date(
					Date.now() + cacheConfig.expireTime
				).toLocaleString()}`,
				requestKey,
				expireTime: new Date(
					Date.now() + cacheConfig.expireTime
				).toLocaleString(),
			})
		}
		HttpLog.mergeRequestLog(requestKey, requestResult.requestKey)
		return {
			data: requestResult.data,
			cancel: requestResult.cancel,
			requestKey: requestResult.requestKey,
			code: requestResult.code,
			request: requestResult.request,
		}
	} catch (err) {
		const errorMsg =
			err instanceof Error ? err.message : '未知请求异常'
		console.error(`执行失败：${errorMsg}`, err)
		// 改造：统一为结构化错误日志格式
		HttpLog.recordError(
			requestKey,
			new Error(`执行失败：${errorMsg}`),
			'request-decorator',
			'request-execute-fail'
		)
		return Promise.reject(new Error(errorMsg))
	}
}

/**
 * 清理过期缓存
 */
function clearExpiredCache(requestKey: string) {
	const now = Date.now()
	// 自定义最大缓存数量，可配置化
	const maxCacheSize = 100
	// 清理过期缓存
	GLOBAL_CACHE_MAP.forEach((value, key) => {
		if (now > value.expireTime) {
			GLOBAL_CACHE_MAP.delete(key)
		}
	})
	// 若缓存数量超过最大值，删除最早存入的缓存（FIFO）
	if (GLOBAL_CACHE_MAP.size > maxCacheSize) {
		const keys = Array.from(GLOBAL_CACHE_MAP.keys())
		for (let i = 0; i < GLOBAL_CACHE_MAP.size - maxCacheSize; i++) {
			GLOBAL_CACHE_MAP.delete(keys[i])
		}
		// 改造：统一为结构化日志格式
		HttpLog.recordLog(requestKey, {
			module: 'request-decorator',
			action: 'cache-clear-overflow',
			detail: `缓存数量超过最大值${maxCacheSize}，已清理早期缓存`,
			requestKey,
			maxCacheSize,
			clearedCount: GLOBAL_CACHE_MAP.size - maxCacheSize,
		})
	}
}
