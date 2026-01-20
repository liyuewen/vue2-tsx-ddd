import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Button } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElButton = componentToTsx<{
	type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text'
	icon?: string
	size?: ElementUIComponentSize
	circle?: boolean
	loading?: boolean
	plain?: boolean
	disabled?: boolean
	title?: string
}>(Button)

export default ElButton
