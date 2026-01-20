import Config from '@/shared/config/config'

// 核心请求装饰器，组装核心逻辑
export { Request } from './decorators/core/request'
// 错误处理装饰器
export { ErrorHandler } from './decorators/core/errorHandler'

// 缓存
export { Cache } from './decorators/enhance/cache'
// loading
export { Loading } from './decorators/enhance/loading'
// 自动取消上次请求
export { Cancelable } from './decorators/enhance/cancelable'
// 防抖
export { Debounce } from './decorators/enhance/debounce'
// 节流
export { Throttle } from './decorators/enhance/throttle'

export { requestAxios } from './axios/index'

Config.fileConfig