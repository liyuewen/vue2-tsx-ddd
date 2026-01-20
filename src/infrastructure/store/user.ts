import { Service } from 'ioc-di'

@Service()
export class UserStore {
	constructor() {}

	getToken() {
		return '12121212'
	}

	getUserPermissions() {
		return []
	}
}
