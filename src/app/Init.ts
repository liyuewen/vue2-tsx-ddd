import 'reflect-metadata'
import Vue, { VueConstructor } from 'vue'
import VueRouter from 'vue-router'
import VueConfig from '@/shared/config/vueConfig'
import {
	RegisterMethods,
	RegisterVueMethods,
} from '@/shared/lib/vue/annotation/vueRegister/register'
import App from './layout/App'
import routes from './router'
import RouterPermissionManager from '@/infrastructure/permission/router'

@RegisterMethods()
@RegisterVueMethods()
export class Init {
	// 保存Vue对象
	protected VueApp: VueConstructor = Vue
	// 保存VueRouter对象
	protected Router!: VueRouter
	// 根组件App
	protected DomApp: typeof App = App

	constructor() {
		this.VueApp.config.productionTip = false
		this.initPlugs()
	}

	private initPlugs(): void {
		this.InitVueRouter()
	}

	/**
	 * 初始化 VueRouter
	 * @constructor
	 * @private
	 */
	private InitVueRouter(): void {
		this.Router = new VueRouter({
			...VueConfig.RouterConfig,
			routes: routes,
		})
		new RouterPermissionManager(this.Router)
		const originalPush = VueRouter.prototype.push
		VueRouter.prototype.push = function push(location: any) {
			// @ts-ignore
			return originalPush.call(this, location).catch(err => err)
		}
	}
}
