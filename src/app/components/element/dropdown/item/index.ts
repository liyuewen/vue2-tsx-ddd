import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { DropdownItem } from 'element-ui'

const ElDropdownItem = componentToTsx<{
	command?: string | number | object
	disabled?: boolean
	divided?: boolean
	icon?: string
}>(DropdownItem)

export default ElDropdownItem
