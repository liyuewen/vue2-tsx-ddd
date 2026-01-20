import { Vue } from 'vue-property-decorator'
import IDemo from './server'
import { DIComponent } from '@/shared/lib/vue/annotation/vueComponent'
import { Inject } from 'ioc-di'

@DIComponent
export default class Demo extends Vue {
	@Inject(IDemo) server = new IDemo()

	protected render() {
		return <div>121212</div>
	}
}
