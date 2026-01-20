import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Alert } from 'element-ui'
import { AlertType } from 'element-ui/types/alert'

const ElAlert = componentToTsx<{
	title?: string
	type?: AlertType
	closable?: boolean
	'show-icon'?: boolean
}>(Alert)

export default ElAlert
