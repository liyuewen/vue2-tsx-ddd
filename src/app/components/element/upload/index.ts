import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Upload } from 'element-ui'

type fileList = { name: string, url: string }[]

const ElUpload = componentToTsx<{
  action: string
  name?: string
  data?: Object
  multiple?: boolean
  'file-list'?: fileList
  'http-request'?: (detail: { action: string, file: File }) => void
  disabled?: boolean
  limit?: number
  onpreview?: (file: File) => void
  onexceed?: (file: File, fileList: fileList) => void
}>(Upload)

export default ElUpload