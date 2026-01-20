import { Component, Vue } from 'vue-property-decorator'
import Header from './components/header'
import { ElCol, ElRow } from '@/app/components/element'
import Sidebar from './components/sidebar'

@Component
export default class Index extends Vue {
	protected render() {
		return (
			<div class="h-full flex flex-col">
				<Header />
				<ElRow type="flex" class="flex flex-1">
					<ElCol class="w-[260px]">
						<Sidebar />
					</ElCol>
					<ElCol class="flex-1">
						<router-view />
					</ElCol>
				</ElRow>
			</div>
		)
	}
}
