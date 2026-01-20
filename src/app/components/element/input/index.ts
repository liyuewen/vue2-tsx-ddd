import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Input } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElInput = componentToTsx<{
  placeholder?: string
  prefixIcon?: string
  suffixIcon?: string
  size?: ElementUIComponentSize
  readonly?: boolean
  disabled?: boolean
  type?: string
  clearable?: boolean
  rows?: number
  autosize?: boolean | {
    minRows: number
    maxRows: number
  }
  maxlength?: number
  autofocus?: boolean
  spellcheck?: boolean
  min?: number
  max?: number
  onBlur?(): void
  oninput?(value: string): void
  scopedSlots?: {
    append?: () => JSX.Element
  }
}>(Input)

export default ElInput