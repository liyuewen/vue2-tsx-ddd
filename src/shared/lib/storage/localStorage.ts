import Utils from '@/shared/lib/utils/utils'
import { getPrefixedName } from './utils'

/**
 * 管理本地localStorage
 */
export default class LocalStorage {
	/**
	 * 获取LocalStorage中的值
	 * @param name
	 * @returns
	 */
	static getLocalStorage(name: string) {
		const prefixedName = getPrefixedName(name)
		const value = localStorage.getItem(prefixedName)
		if (Utils.isJsonString(value)) {
			return JSON.parse(value)
		}
		return null
	}

	/**
	 * 设置LocalStorage
	 * @param name 原始键名
	 * @param value 键值
	 */
	static setLocalStorage(name: string, value: string) {
		const prefixedName = getPrefixedName(name)
		localStorage.setItem(prefixedName, value)
	}

	/**
	 * 清除localStorage中的用户信息
	 */
	static clearLocalStorage(name: string) {
		const prefixedName = getPrefixedName(name)
		localStorage.removeLocalStorage(prefixedName)
	}
}
