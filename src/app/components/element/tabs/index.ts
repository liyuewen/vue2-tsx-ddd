import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Tabs } from 'element-ui'

const ElTabs = componentToTsx<{
	type?: 'card' | 'border-card'
	tabPosition?: 'top' | 'right' | 'bottom' | 'left'
	"on-tab-click"?: (e: any) => void
}>(Tabs)
export default ElTabs
