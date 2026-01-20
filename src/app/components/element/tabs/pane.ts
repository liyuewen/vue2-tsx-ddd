import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { TabPane } from 'element-ui'

const ElTabPane = componentToTsx<{
	label: string
	name?: string
}>(TabPane)
export default ElTabPane
