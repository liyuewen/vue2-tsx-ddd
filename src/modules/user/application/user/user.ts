import { Service } from 'ioc-di'

// 假设这是写在service中的接口
async function getUerList() {
	return [
		{
			id: '1',
			name1: '1',
			role2: 'editor',
			lastIP: '1',
		},
		{
			id: '2',
			name1: '2',
			role2: 'admin',
			lastIP: '1',
		},
	]
}

@Service()
export default class UserAppLication {
	async isAdmin() {
		const res = await getUerList()
		return res
	}
}
