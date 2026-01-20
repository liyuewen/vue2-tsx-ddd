import {
	Cancelable,
	Debounce,
	Throttle,
	ErrorHandler,
	Cache,
	Request,
	requestAxios,
} from '@/shared/lib/request'
import { Service } from 'ioc-di'

@Service()
export default class TestApi {

	@Cache(5000)
	@Cancelable()
	// @Debounce()
	// @Throttle()
	// @ErrorHandler()
	@Request()
	async getInfo(params: any, params1: any, params2: any) {
		return requestAxios.request<string>({
			url: '/b',
			method: 'POST',
			params: { params },
			data: { params1, params2 },
		})
	}
}
