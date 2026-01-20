import type { RouteConfig } from 'vue-router'

const routes: Array<RouteConfig> = [
	{
		path: '/login',
		name: 'login',
		component: () =>
			import(/* webpackChunkName: 'login' */ '@/app/layout/login'),
	},
	{
		path: '/',
		component: () =>
			import(/* webpackChunkName: 'layoutIndex' */ '@/app/layout/index'),
		redirect: {
			name: 'index',
		},
		children: [
			{
				path: '/index',
				name: 'index',
				component: () =>
					import(
						/* webpackChunkName: 'index' */ '@/modules/user/presentation/pages/demo'
					),
			}
		],
	},
]

export default routes
