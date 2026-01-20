import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Dialog } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElDialog = componentToTsx<{
	visible: boolean
	title?: string
	fullscreen?: boolean
	width?: string
	modal?: boolean
	'modal-append-to-body'?: boolean
	'append-to-body'?: boolean
	'before-close'?: (done: () => void) => void
}>(Dialog)

export default ElDialog
