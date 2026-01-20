import { Vue } from 'vue-property-decorator'
import { DIComponent } from '@/shared/lib/vue/annotation/vueComponent'
import { Inject } from 'ioc-di'

@DIComponent
export default class TablePro extends Vue {
	protected render() {
		return <div>121212</div>
	}
}
