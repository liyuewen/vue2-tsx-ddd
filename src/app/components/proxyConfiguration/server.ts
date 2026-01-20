import { CookieStorage } from '@/shared/lib/storage'
import { Notification } from 'element-ui'

export class ProxyConfigurationServer {
	dialogVisible = false

	ipList = [
		{
			value: 'http://172.29.240.1:8081',
		},
		{
			value: 'http://127.0.0.1:8081',
		},
		{
			value: 'http://localhost:8081',
		},
	]

	ip = CookieStorage.getCookie('baseUrl') || ''

	submit() {
		CookieStorage.setCookie('baseUrl', this.ip)
		Notification({
			title: '修改 IP 成功',
			message: 'ip 已经修改为' + this.ip,
		})
		this.dialogVisible = false
	}
}
