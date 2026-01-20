import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { FormItem } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElFormItem = componentToTsx<{
  prop?: string
  label?: string
  required?: boolean
  size?: ElementUIComponentSize
  rules?: {//rules需配合prop使用
    required?: boolean
    type?: string
    message?: string
    trigger?: 'blur' | 'change'
    min?: number
    max?: number
    validator?: (rule: any, value: string, callback: (error: Error) => void) => void
  }[]
  'show-message'?: boolean
  'inline-message'?: boolean
}>(FormItem)
export default ElFormItem