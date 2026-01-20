interface DebouncedFunction<T extends (...args: any[]) => any> {
	(...args: Parameters<T>): void
	cancel(): void
	flush(): ReturnType<T> | undefined
}

export default class Utils {
	/**
	 * 判断传入的值是否为空
	 * ""
	 * NaN
	 * []
	 * {}
	 * undefined
	 * null
	 * void 0
	 * 以上都表示空值函数返回 false
	 * @param data
	 * @returns
	 */
	static isExists<T>(data: T): data is NonNullable<T> {
		if (!data) return false
		if (JSON.stringify(data) === '{}') return false
		if (JSON.stringify(data) === '[]') return false
		return true
	}

	/**
	 * 是否是对象
	 * @param value
	 * @returns
	 */
	static isObject(value: any): value is Object {
		return Object.prototype.toString.call(value) == '[object Object]'
	}

	/**
	 * 判断当前值是否可以被JSON.parse
	 * @param value 需要校验的值
	 * @returns
	 */
	static isJsonString(value: unknown): value is string {
		try {
			return (
				typeof value === 'string' &&
				value.trim() !== '' &&
				(JSON.parse(value), true)
			)
		} catch {
			return false
		}
	}

	/**
	 * 获取本地图片
	 * @param str
	 * @returns
	 */
	public static getImage(str: string) {
		// if (process.env.NODE_ENV === 'production') {
		// 	return require(`@application/assets/image/${str}`).default
		// } else {
		// 	return require(`@application/assets/image/${str}`)
		// }
	}

	/**
	 *
	 * @param func 要防抖的函数
	 * @param wait 延迟毫秒数
	 * @param options.leading 是否在开始时立即调用（默认 false）
	 * @param options.trailing 是否在延迟结束后调用（默认 true）
	 * @returns 包装后的函数，带有 cancel() 和 flush() 方法
	 */
	public static debounce<T extends (...args: any[]) => any>(
		func: T,
		wait: number = 300,
		options: { leading?: boolean; trailing?: boolean } = {}
	): DebouncedFunction<T> {
		let timeoutId: ReturnType<typeof setTimeout> | null = null
		let lastArgs: Parameters<T> | null = null
		let lastThis: ThisParameterType<T> | null = null
		let result: ReturnType<T> | undefined

		const { leading = false, trailing = true } = options

		if (typeof func !== 'function') {
			throw new TypeError('当前没有函数')
		}

		if (!Number.isNaN(wait)) {
			throw new RangeError('wait类型出错')
		}

		if (wait < 0) {
			throw new RangeError('wait必须大于或者等于0')
		}

		/** 执行函数 */
		function invokeFunc(): ReturnType<T> {
			const args = lastArgs!
			const thisArg = lastThis!
			lastArgs = lastThis = null
			result = func.apply(thisArg, args)
			return result as ReturnType<T>
		}

		/** 重新计时 */
		function startTimer(pendingFunc: () => void, wait: number): void {
			timeoutId = setTimeout(pendingFunc, wait)
		}

		/** 清楚定时器 */
		function cancelTimer(): void {
			if (timeoutId !== null) {
				clearTimeout(timeoutId)
				timeoutId = null
			}
		}

		/** 初次立即执行通过 leading 去判断 */
		function leadingEdge(): void {
			if (leading) {
				result = invokeFunc()
			}
			// 执行后开始计时，第二次开始就变为防抖
			startTimer(timerExpired, wait)
		}

		/** 第一次触发时立即执行 */
		function timerExpired(): ReturnType<T> | undefined {
			const shouldInvoke = trailing && lastArgs !== null
			if (shouldInvoke) {
				return trailingEdge()
			}
			// 清理状态
			timeoutId = null
			lastArgs = lastThis = null
			return result
		}

		/** 延迟时间结束后，执行最后一次调用 */
		function trailingEdge(): ReturnType<T> {
			timeoutId = null
			// 只有在 trailing 为 true 且有 pending 调用时才执行
			if (trailing && lastArgs !== null) {
				return invokeFunc()
			}
			// 否则清理
			lastArgs = lastThis = null
			return result as ReturnType<T>
		}

		/** 防抖方法入口 */
		function debounced(
			this: ThisParameterType<T>,
			...args: Parameters<T>
		): void {
			lastArgs = args
			lastThis = this

			if (timeoutId === null) {
				leadingEdge()
			} else {
				// 重新计时
				cancelTimer()
				startTimer(timerExpired, wait)
			}
		}

		/** 取消 */
		debounced.cancel = function () {
			if (timeoutId !== null) {
				clearTimeout(timeoutId)
				timeoutId = null
			}
			lastArgs = lastThis = null
		}

		/** 立刻执行 */
		debounced.flush = function () {
			if (timeoutId === null) {
				return result
			}
			const res = trailingEdge()
			return res
		}

		return debounced as DebouncedFunction<T>
	}
}