import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Autocomplete } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElAutocomplete = componentToTsx<{
	placeholder?: string
	size?: ElementUIComponentSize
	'fetch-suggestions'?: (query: string, cb: (suggestions: any[]) => void) => void
}>(Autocomplete)

export default ElAutocomplete
