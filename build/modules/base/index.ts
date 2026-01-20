import HTMLPlugin, { HTMLPluginOptions } from 'modules/html'
import {
	Compiler,
	Configuration,
	RuleSetRule,
	WebpackPluginInstance,
} from 'webpack'
import WebpackBar from 'webpackbar'
import path from 'path'

export interface WebpackBaseConfig {
	/** 程序代码所在的目录 如: src */
	context: string
	/** 当前是否为本地环境 */
	dev: boolean
	/** 当前程序入口 */
	entry: string
	/** 当前程序根目录 */
	publicPath?: string
	/** 输出目录 */
	output: Configuration['output']
	/** 代码分割、缓存、压缩等打包优化 */
	optimization?: Configuration['optimization']
	/** 默认解析的模块后缀 */
	extensions?: string[]
	/** 模块导入路径别名 */
	alias?: Record<string, string>
	/** loader处理逻辑 */
	rules: Array<RuleSetRule | RuleSetRule[]>
	/** Webpack插件列表 */
	plugins?: (
		| ((this: Compiler, compiler: Compiler) => void)
		| WebpackPluginInstance
	)[]
	/** html-webpack-plugin 插件的配置项，用于生成入口HTML并自动注入打包资源 */
	HTMLPluginOptions?: HTMLPluginOptions
}

const rulesHandle = (
	rules: Array<RuleSetRule | RuleSetRule[]>
): RuleSetRule[] => {
	const result: RuleSetRule[] = []
	rules.forEach(rule => {
		if (Array.isArray(rule)) {
			result.push(...rule)
		} else {
			result.push(rule)
		}
	})
	return result
}

/**
 * 懒加载
 * 当打包时需要关闭懒加载否则会导致tsx被懒加载模块识别处理，导致打包出来后依赖性会保留tsx
 * @param dev 本地开发环境: true
 * @returns
 */
const lazyCompilation = (dev: boolean) => {
	if (!dev) {
		return false
	}
	return {
		imports: true,
		entries: false,
		backend: {
			client: path.resolve(__dirname, './lazy-compilation-web.js'),
		},
	}
}

const webpackBaseConfig = (options: WebpackBaseConfig): Configuration => {
	const {
		context,
		dev,
		entry,
		output,
		optimization = {},
		rules = [],
		extensions = [],
		alias,
		plugins = [],
		HTMLPluginOptions,
	} = options
	
	return {
		entry: entry,
		output: output,
		optimization: {
			splitChunks: false,
			minimize: false,
			...optimization,
		},
		experiments: {
			lazyCompilation: lazyCompilation(dev),
		},
		infrastructureLogging: {
			appendOnly: true,
			level: 'warn',
		},
		target: ['web', 'es5'],
		stats: {
			preset: 'errors-only',
		},
		resolve: {
			extensions: ['.tsx', '.ts', '.js', '.json', ...extensions],
			alias: {
				...alias,
				'@': context,
			},
		},
		module: {
			rules: rulesHandle(rules),
		},
		plugins: [new WebpackBar(), HTMLPlugin(HTMLPluginOptions), ...plugins],
	}
}

export default webpackBaseConfig
