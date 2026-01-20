import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Form } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

type ElFormRules = Record<
	string,
	{
		validator?: (
			rule: any,
			value: string,
			callback: (error: Error) => void
		) => void
		trigger?: 'blur' | 'change'
		key?: string
		tip?: string
	}[]
>

const ElForm = componentToTsx<{
	labelWidth?: string
	inline?: boolean
	size?: ElementUIComponentSize
	labelPosition?: 'left' | 'right' | 'top'
	model?: object
	rules?: ElFormRules
}>(Form)
export default ElForm

export { ElFormRules }
