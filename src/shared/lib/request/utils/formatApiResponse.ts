import HttpLog, { GeneralLogItem } from '../../console/httpLog'
import Log from '../../console/log'
import { RequestResult } from '../axios'

interface FormatApiResponseOptions {
	result: RequestResult
}

interface FormatApiResponseResult<T> {
	data: T
	code: number
	cancel: () => void
}

export default class FormatApiResponse {
	static format<T extends unknown = any>(
		options: FormatApiResponseOptions
	): FormatApiResponseResult<T> {
		const { result } = options
		const logs = HttpLog.getFullRequestLog(result.requestKey)
		let obj = {
			logs: logs,
			logsSttring: logs.map(v => v.content.detail),
			request: result.request,
			requestKey: result.requestKey,
		}
		Log.info('请求过程', obj)
		return {
			data: result.data as T,
			code: result.code,
			cancel: result.cancel,
		}
	}
}
