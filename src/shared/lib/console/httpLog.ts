// 日志类型
type LogType = 'log' | 'error'


interface StructuredLogContent {
	/** 模块名：axios / request-decorator / cache / debounce 等 */
	module: string
	/** 动作描述：request-enter / cache-hit / cancel-save 等 */
	action: string
	/** 详细信息：缓存Key、有效期、错误详情等（支持字符串/对象） */
	detail: string | object
	/** 扩展字段：支持不同模块添加自定义属性（如请求配置、入参等） */
	[key: string]: any
}

interface ErrorMessage {
	detail: string
	stack: string[]
}

// 日志结构
export interface GeneralLogItem {
	content: StructuredLogContent | ErrorMessage
	timestamp: number
	type: LogType 
}


export default class HttpLog {
	// 单一 Map 存储所有日志，简化维护，降低内存开销
	private static logMap: Map<string, GeneralLogItem[]> = new Map()

	/**
	 * 通用正常日志记录方法
	 * @param requestKey 唯一请求标识（关联全链路日志）
	 * @param content 外部传入的日志内容
	 * @param module 模块名
	 * @param action 动作描述
	 */
	public static recordLog(
		requestKey?: string,
		content?: StructuredLogContent | object,
		module?: string,
		action?: string
	): void {
		if (!requestKey) return

		// 格式化日志内容
		const formattedContent = this._formatLogContent(content, module, action)

		// 构建标准日志项
		const logItem: GeneralLogItem = {
			content: formattedContent,
			timestamp: Date.now(),
			type: 'log',
		}

		this._appendToLogMap(requestKey, logItem)
	}

	/**
	 * 专用错误日志记录方法
	 * @param requestKey 唯一请求标识
	 * @param error 外部传入的错误信息
	 * @param module 模块名
	 * @param action 动作描述
	 */
	public static recordError(
		requestKey?: string,
		error?: any,
		module?: string,
		action?: string
	): void {
		if (!requestKey || !error) return


		let formattedError: ErrorMessage | StructuredLogContent
		if (error.error && error.stack) {
			formattedError = this._formatErrorMessage(error)
		} else if (typeof error === 'object' && !('error' in error)) {
			formattedError = this._formatLogContent(
				error,
				module,
				action
			) as StructuredLogContent
		} else {
			formattedError = this._formatErrorMessage(error)
		}
		const errorLogItem: GeneralLogItem = {
			content: formattedError,
			timestamp: Date.now(),
			type: 'error',
		}

		this._appendToLogMap(requestKey, errorLogItem)
	}

	/**
	 * 获取单个请求的全链路日志
	 * @param requestKey 唯一请求标识
	 * @param clearAfterGet 是否获取后清理
	 * @param filterType 筛选 'log' 或 'error' 类型日志
	 * @returns 按记录时间正序
	 */
	public static getFullRequestLog(
		requestKey: string,
		clearAfterGet: boolean = true,
		filterType?: LogType
	): GeneralLogItem[] {
		if (!requestKey) return []

		let logArr = this.logMap.get(requestKey) || []

		if (filterType) {
			logArr = logArr.filter(item => item.type === filterType)
		}

		const resultLog = JSON.parse(JSON.stringify(logArr))

		resultLog.sort((a: GeneralLogItem, b: GeneralLogItem) => {
			return a.timestamp - b.timestamp
		})

		if (clearAfterGet) {
			this.logMap.delete(requestKey)
		}

		return resultLog
	}

	/**
	 * 手动清理单个请求的日志
	 * @param requestKey 唯一请求标识
	 */
	public static clearSingleRequestLog(requestKey: string): void {
		if (!requestKey) return
		this.logMap.delete(requestKey)
	}

	/**
	 * 清理所有请求日志
	 */
	public static clearAllLogs(): void {
		this.logMap.clear()
	}

	/**
	 * 将 fromKey（A）的日志合并到 toKey（B）的日志末尾
	 * @param fromKey 源请求标识（A）
	 * @param toKey 目标请求标识（B）
	 * @param clearFromKeyAfterMerge 合并后是否清理源日志
	 */
	public static mergeRequestLog(
		fromKey: string,
		toKey: string,
		clearFromKeyAfterMerge: boolean = true
	): void {
		if (!fromKey || !toKey || fromKey === toKey) return

		const fromLogArr = this.logMap.get(fromKey) || []
		const toLogArr = this.logMap.get(toKey) || []

		toLogArr.push(...fromLogArr)

		this.logMap.set(toKey, toLogArr)

		if (clearFromKeyAfterMerge) {
			this.logMap.delete(fromKey)
		}
	}

	/**
	 * 追加日志
	 * @private
	 */
	private static _appendToLogMap(
		requestKey: string,
		logItem: GeneralLogItem
	): void {
		if (!this.logMap.has(requestKey)) {
			this.logMap.set(requestKey, [])
		}
		const targetArr = this.logMap.get(requestKey)!
		targetArr.push(logItem)
	}

	/**
	 * 格式化日志内容
	 * @private
	 * @param content 原始日志内容
	 * @param module 模块名
	 * @param action 动作描述
	 */
	private static _formatLogContent(
		content?: string | StructuredLogContent | object,
		module?: string,
		action?: string
	): StructuredLogContent {
		// 空值处理
		if (!content) {
			return {
				module: module || 'unknown',
				action: action || 'unknown-action',
				detail: '[空日志内容]',
			} as StructuredLogContent
		}

		// 包装为结构化对象
		if (typeof content === 'string') {
			return {
				module: module || 'unknown',
				action: action || 'unknown-action',
				detail: content,
			} as StructuredLogContent
		}

		// 结构化对象类型，补全默认字段
		try {
			const structuredContent = content as StructuredLogContent
			const completeContent = {
				...structuredContent,
				module: structuredContent.module ?? module ?? 'unknown',
				action: structuredContent.action ?? action ?? 'unknown-action',
				detail: structuredContent.detail ?? '[无详细信息]',
			}

			// 处理循环引用和特殊类型
			return JSON.parse(
				JSON.stringify(completeContent, (key, value) => {
					if (typeof value === 'function') return '[Function]'
					if (value === null || value === undefined) return '[Null/Undefined]'
					return value
				})
			)
		} catch (e) {
			return {
				module: module || 'unknown',
				action: action || 'unknown-action',
				detail: `[格式化失败] ${content?.toString() || '未知业务内容'}`,
			} as StructuredLogContent
		}
	}

	/**
	 * 格式化错误信息为标准 ErrorMessage 结构
	 * @private
	 */
	private static _formatErrorMessage(error: any): ErrorMessage {
		if (error instanceof Error) {
			return {
				detail: error.message || '未知错误',
				stack: error.stack
					? error.stack.split('\n').map(line => line.trim())
					: [],
			}
		}

		return {
			detail: error.error || JSON.stringify(error) || '未知错误',
			stack: error.stack || [],
		}
	}
}
