import LocalStorage from '../storage/localStorage'

type ThemeType = 'light' | 'dark'

/**
 * 主题色管理
 */
export default class ThemeColor {
	private themeType: ThemeType = 'light'

	/**
	 * 初始化主题色
	 */
	init() {
		this.themeType = LocalStorage.getLocalStorage('theme') || 'light'
		this.switchTheme(this.themeType)
	}

	/**
	 * 设置主题方法
	 * @param theme 主题类型
	 */
	switchTheme(theme: ThemeType) {
		document.documentElement.setAttribute('data-theme', theme)
	}
}
