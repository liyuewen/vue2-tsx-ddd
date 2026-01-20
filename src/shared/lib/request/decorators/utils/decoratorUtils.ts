export const METADATA_KEYS = {
	/** 存储缓存功能的配置项（如 expireTime：缓存有效期）*/
	CACHE_CONFIG: 'CACHE_CONFIG',

	/** 存储防抖功能的配置项（如 delay：防抖延迟时间）*/
	DEBOUNCE_CONFIG: 'DEBOUNCE_CONFIG',

	/** 存储节流功能的配置项（如 interval：节流间隔时间）*/
	THROTTLE_CONFIG: 'THROTTLE_CONFIG',

	/** 存储是否需要启用“取消重复请求”的标识（布尔值）*/
	NEED_CANCEL: 'NEED_CANCEL',

	/** 存储是否需要启用“防抖”的标识（布尔值）*/
	NEED_DEBOUNCE: 'NEED_DEBOUNCE',

	/** 存储是否需要启用“节流”的标识（布尔值）*/
	NEED_THROTTLE: 'NEED_THROTTLE',

	/** 存储是否需要启用“缓存”的标识（布尔值）*/
	NEED_CACHE: 'NEED_CACHE'
}

// 取消函数Map
export const GLOBAL_CANCEL_MAP = new Map<string, (msg?: string) => void>()
// 缓存Map
export const GLOBAL_CACHE_MAP = new Map<
	string,
	{ data: any; expireTime: number, requestKey: string }
>()
// 防抖定时器Map
export const GLOBAL_DEBOUNCE_MAP = new Map<string, NodeJS.Timeout>()
// 节流时间戳Map
export const GLOBAL_THROTTLE_MAP = new Map<string, number>()

/**
 * 生成请求唯一标识
 */
export function generateRequestKey(
	url: string,
	method: string,
	params: any
): string {
	const fullUrl = url
	return `${method}_${fullUrl}_${JSON.stringify(params || {})}`
}