import Config from '@/shared/config/config'

/**
 * 给名称添加统一前缀
 * @param name 原始键名
 * @returns 带前缀的键名
 */
export function getPrefixedName(name: string): string {
	const prefix = Config.prefix || ''
	return prefix ? `${prefix}_${name}` : name
}
