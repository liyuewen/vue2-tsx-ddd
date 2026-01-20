type AsyncFn<T = any> = (...args: any[]) => Promise<T>

type NamedAsyncFns = Record<string, AsyncFn>

type UnwrapPromise<T> = T extends Promise<infer U> ? U : T

export type AsyncResult<T extends NamedAsyncFns> = {
	[K in keyof T]: UnwrapPromise<ReturnType<T[K]>>
}

export interface AsyncRunResult<T extends NamedAsyncFns> {
	readonly loading: false
	readonly error: Error | null
	readonly data: AsyncResult<T> | null
}

/**
 * 异步任务执行策略
 * - all: 所有任务必须全部成功，任一失败则整体失败（类比 Promise.all）
 * - any: 至少一个任务成功即可，全部失败才整体失败（类比 Promise.any）
 * - settle: 等待所有任务执行完毕，无论成败，只返回成功的任务数据（类比 Promise.allSettled）
 */
export type Strategy = 'all' | 'any' | 'settle'

/**
 * 异步任务管理器
 * @example
 * // 1. 定义异步任务集合
 * const tasks = {
 *   getUser: () => fetch('/api/user').then(res => res.json()),
 *   getList: () => fetch('/api/list').then(res => res.json())
 * }
 * // 2. 创建管理器实例（默认策略 'all'）
 * const manager = new AsyncManager(tasks)
 * // 3. 方式1：异步执行（推荐）
 * const run = async () => {
 *   const result = await manager.run('all')
 *   if (result.error) console.error('失败:', result.error)
 *   else console.log('数据:', result.data)
 * }
 * run()
 * // 4. 方式2：同步执行（无返回，通过实例属性获取结果）
 * manager.runSync('settle')
 * console.log('加载状态:', manager.loading)
 * console.log('最终数据:', manager.data)
 */
export class AsyncManager<T extends NamedAsyncFns> {
	private readonly tasks: T
	private readonly defaultStrategy: Strategy

	loading = false
	error: Error | null = null
	data: AsyncResult<T> | null = null

	/**
	 * 初始化管理器
	 * @param tasks 命名异步函数对象
	 * @param strategy 默认执行策略
	 */
	constructor(tasks: T, strategy: Strategy = 'all') {
		this.tasks = tasks
		this.defaultStrategy = strategy
	}

	/**
	 * 执行所有任务（实例方法）
	 */
	async run(strategy?: Strategy): Promise<AsyncRunResult<T>> {
		this.loading = true
		this.error = null
		this.data = null
		return this._runSync(this.tasks, strategy ?? this.defaultStrategy)
	}

	runSync(strategy?: Strategy) {
		this.loading = true
		this.error = null
		this.data = null
		this._runSync(this.tasks, strategy ?? this.defaultStrategy).then(res => {
			this.setData(res)
		})
	}

	private async _runSync<T extends NamedAsyncFns>(
		tasks: T,
		strategy: Strategy
	): Promise<AsyncRunResult<T>> {
		const keys = Object.keys(tasks) as (keyof T)[]

		try {
			const promises = keys.map(key => tasks[key]())
			const settled = await Promise.allSettled(promises)
			if (strategy === 'any') {
				const fulfilled = settled.find(r => r.status === 'fulfilled')
				if (fulfilled) {
					const data = {} as AsyncResult<T>
					keys.forEach((key, i) => {
						if (settled[i].status === 'fulfilled') {
							data[key] = settled[i].value
						}
					})
					return { loading: false, error: null, data }
				} else {
					throw new AggregateError(
						settled.map(r => (r as PromiseRejectedResult).reason),
						'All tasks rejected'
					)
				}
			}

			if (strategy === 'settle') {
				const data = {} as AsyncResult<T>
				keys.forEach((key, i) => {
					if (settled[i].status === 'fulfilled') {
						data[key] = settled[i].value
					}
				})
				return { loading: false, error: null, data }
			}

			const results = await Promise.all(promises)
			const data = {} as AsyncResult<T>
			keys.forEach((key, i) => {
				data[key] = results[i]
			})
			return { loading: false, error: null, data }
		} catch (err) {
			return {
				loading: false,
				error: err as Error,
				data: null,
			}
		}
	}

	private setData(data: AsyncRunResult<T>) {
		this.data = data.data
		this.loading = data.loading
		this.error = data.error
	}
}

export type SingleAsyncResult<T extends AsyncFn> = UnwrapPromise<ReturnType<T>>

/**
 * 单个异步任务管理器
 */
export class SingleAsyncTask<T extends AsyncFn> {
	private readonly manager: AsyncManager<{ _single: T }>

	loading = false
	error: Error | null = null
	data: SingleAsyncResult<T> | null = null

	constructor(task: T, strategy: Strategy = 'all') {
		this.manager = new AsyncManager({ _single: task }, strategy)
		this.syncState()
	}

	private syncState() {
		Object.defineProperties(this, {
			loading: { get: () => this.manager.loading },
			error: { get: () => this.manager.error },
			data: { get: () => this.manager.data?._single ?? null },
		})
	}

	async run(
		strategy?: Strategy
	): Promise<AsyncRunResult<SingleAsyncResult<T>>> {
		const result = await this.manager.run(strategy)
		return {
			...result,
			data: result.data?._single ?? null,
		}
	}

	runSync(strategy?: Strategy): void {
		this.manager.runSync(strategy)
	}
}
