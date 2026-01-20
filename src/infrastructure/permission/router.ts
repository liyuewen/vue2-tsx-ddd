import VueRouter, { Route } from 'vue-router'
import { hasPermission } from '@/infrastructure/permission/utils'
import { UserStore } from '../store/user'

export default class RouterPermissionManager {
	private userStore: UserStore

	// 路由白名单,无需登录即可访问的页面
	private whiteNameList: string[] = ['login', '404', '500']

	constructor(private router: VueRouter) {
		this.userStore = new UserStore()
		this.setupRouterGuard()
	}

	/**
	 * 初始化路由前置守卫
	 */
	private setupRouterGuard(): void {
		this.router.beforeEach(async (to: Route, from: Route, next: Function) => {
			try {
				// 白名单页面直接放行
				if (this.whiteNameList.includes(to.name as string)) {
					next()
					return
				}

				// 获取token
				const token = this.userStore.getToken()
				if (!token) {
					// 未登录，重定向到登录页，记录当前页面用于登录后返回
					next({ name: 'login', query: { redirect: to.fullPath } })
					return
				}

				// 校验页面权限
				if (this.checkPagePermission(to, this.userStore.getUserPermissions())) {
					// 权限通过，放行
					next()
				} else {
					// 无权限，重定向到403页面
					next({ name: '403', replace: true })
				}
			} catch (error) {
				console.error('路由守卫异常：', error)
				// 异常兜底，重定向到500页面
				next({ name: '500', replace: true })
			}
		})
	}

	/**
	 * 校验当前页面是否有权限访问
	 * @param to 目标路由
	 * @param userPermissions 用户权限列表
	 * @returns 是否有权限
	 */
	private checkPagePermission(to: Route, userPermissions: string[]): boolean {
		// 路由元信息中未配置权限，默认放行（如首页）
		if (!to.meta?.permissionCode) {
			return true
		}
		// 校验用户是否拥有该页面的权限码
		return hasPermission(userPermissions, to.meta.permissionCode as string)
	}
}
