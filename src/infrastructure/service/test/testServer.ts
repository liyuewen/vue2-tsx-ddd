import { Inject, Service } from 'ioc-di'
import TestApi from '@/infrastructure/api/test'
import UserModel from '@/modules/user/domain/model/user'
import FormatApiResponse from '@/shared/lib/request/utils/formatApiResponse'

@Service()
export default class TestServer {
	@Inject()
	private testApi!: TestApi

	async getInfo(params: any, params1: any, params2: any) {
		const result = await this.testApi.getInfo(params, params1, params2)
		const user = new UserModel({
			id: '1',
			name: 't',
			role: 'test',
			lastIP: '127.0.0.1',
		})
		return FormatApiResponse.format<UserModel>({
			result: { ...result, data: user },
		})
	}
}
