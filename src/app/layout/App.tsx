import { EnvironmentConfig } from '@/infrastructure/environmentConfig'
import { ProxyConfiguration } from '@/app/components'
import { Component, Vue } from 'vue-property-decorator'
import "@/shared/assets/styles/index.less"

@Component
export default class App extends Vue {
	protected render() {
		return (
			<div id="app">
				<router-view />
				{EnvironmentConfig.isDevelopment() ? <ProxyConfiguration /> : null}
			</div>
		)
	}
}
