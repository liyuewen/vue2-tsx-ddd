import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Image } from 'element-ui'

const ElImage = componentToTsx<{
	src: string
	fit: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
	alt?: string
	lazy?: boolean
	'scroll-container'?: string | HTMLElement
	'preview-src-list'?: Array<string>
	'z-index'?: number
}>(Image)
export default ElImage
