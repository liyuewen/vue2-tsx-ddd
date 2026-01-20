```TS
/**
 * 标记为服务类（用于依赖注入/服务管理）
 */
@Service()
export default class TestDao {
    /**
     * 启用缓存功能（默认缓存有效期 5 分钟）
     * @description 相同请求参数会优先返回缓存数据，避免重复请求
     */
    @Cache()
    /**
     * 启用取消重复请求功能
     * @description 相同请求未完成时，会拦截后续重复请求并取消前一次请求
     */
    @Cancelable()
    /**
     * 启用防抖功能（默认延迟 300ms）
     * 防抖功能比节流功能优先级更高，若是启动了防抖节流会失效
     * @description 短时间内多次触发请求，只会在最后一次触发后延迟执行
     */
    @Debounce()
    /**
     * 启用节流功能（默认间隔 500ms）
     * @description 短时间内多次触发请求，会按照固定间隔执行，避免请求过于频繁
     */
    @Throttle()
    /**
     * 核心请求装饰器（组装请求配置、执行请求流程）
     * @description 整合所有请求相关配置，自动处理参数解析、请求发送、响应处理等逻辑
     */
    @Request()
    async getInfo(
        params: any,
        params1: any,
        params2: any
    ) {}
}
```
