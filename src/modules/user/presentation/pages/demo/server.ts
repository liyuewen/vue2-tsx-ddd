import { Inject, Service } from 'ioc-di'
import TestServer from '@/infrastructure/service/test/testServer'
import { SingleAsyncTask } from '@/shared/lib/utils/asyncManager'

@Service()
export default class IDemo {
	@Inject()
	testServerImpl!: TestServer

	taskManager = new SingleAsyncTask(async () => Date.now())

	generateString(n: number) {
		if (n % 4 === 0) {
			return '双数双数双数双数双数双数双数'
		}
		if (n % 3 === 0) {
			return '333333333333333333333333333333'
		}
		if (n % 2 === 0) {
			return '双数双数双数双数双数双数双数双数双数双数双数双数双数双数双数双数双数双数双数双数'
		}
		return '单数'
	}
}
