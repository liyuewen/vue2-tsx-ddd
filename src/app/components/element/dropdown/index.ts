import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Dropdown } from 'element-ui'
import { ButtonType } from 'element-ui/types/button'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElDropdown = componentToTsx<{
	type?: ButtonType
	size?: ElementUIComponentSize
	trigger?: 'hover' | 'click'
	oncommand?: (res: any) => void
}>(Dropdown)

export default ElDropdown
