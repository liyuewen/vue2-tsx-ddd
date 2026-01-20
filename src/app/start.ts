import 'element-ui/lib/theme-chalk/index.css';
import { CreateElement } from 'vue'
import { Already, Inject, Root, Service } from 'ioc-di'
import { TestStroe } from '@/infrastructure/store/test'
import { Init } from '@/app/Init'
import VueDIProvider from '@/shared/lib/vue/annotation/vueComponent'
import Log from '@/shared/lib/console/log'
import { UserStore } from '@/infrastructure/store/user';

@Root()
@Service()
class StartRun extends Init {
	@Inject() private provider!: VueDIProvider

	@Inject() testStroe!: TestStroe

	@Inject() userStroe!: UserStore

	constructor() {
		super()
		this.InitRun()
	}

	@Already
	InitRun() {
		Log.info('欢迎使用', 'v1.0.0')
		new this.VueApp({
			router: this.Router,
			provide: {
				[VueDIProvider.key]: this.provider,
			},
			render: (h: CreateElement) => h(this.DomApp),
		}).$mount('#app')
	}
}

new StartRun()
