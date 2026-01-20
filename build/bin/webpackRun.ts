import { Configuration, webpack } from 'webpack'
import WebpackDevServer from 'webpack-dev-server'
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin'
import path from 'path'
import { deleteSync } from 'del'
import net from 'net'

import webpackBaseConfig, { WebpackBaseConfig } from 'modules/base'
import rulesHandle from './rules'

interface WebpackRunOptions extends Omit<WebpackBaseConfig, 'rules'> {
	publicPath?: 'dynamics' | string
	port?: number
}

export default class WebpackRun {
	options!: WebpackRunOptions

	webpackConfig!: Configuration

	constructor(options: WebpackRunOptions) {
		this.init(options)
	}

	async init(options: WebpackRunOptions) {
		this.options = options
		this.webpackConfig = webpackBaseConfig({
			context: options.context,
			dev: options.dev,
			entry: options.entry,
			output: options.output,
			optimization: options.optimization,
			rules: rulesHandle(),
			extensions: options.extensions,
			alias: options.alias,
			HTMLPluginOptions: options.HTMLPluginOptions,
			plugins: [
				new ForkTsCheckerWebpackPlugin({
					typescript: {
						configFile: path.resolve(options.context, 'tsconfig.json'),
					},
				}),
				...(options.plugins || []),
			],
		})
	}

	/** 处理公共路径 */
	async handlerPublicPath() {
		this.options.port = await this.getPort()
		if (this.options?.publicPath === 'dynamics') {
			this.options.publicPath = `http://localhost:${this.options.port}/`
			this.options.output!.publicPath = this.options.publicPath
			this.options.HTMLPluginOptions!.publicPath = this.options.publicPath
		} else {
			this.options.output!.publicPath = this.options?.publicPath || '/'
			if (this.options.HTMLPluginOptions) {
				this.options.HTMLPluginOptions!.publicPath =
					this.options?.publicPath || '/'
			}
		}
	}

	async start() {
		try {
			await this.handlerPublicPath()
			const options = this.options
			const compiler = webpack({
				...this.webpackConfig,
				mode: 'development',
				cache: {
					type: 'filesystem',
				},
			})
			const server = new WebpackDevServer(
				{
					hot: true,
					liveReload: false,
					allowedHosts: 'all',
					compress: true,
					port: this.options.port,
					watchFiles: {
						paths: path.resolve(options.context),
						options: {
							ignored: /package.json$/,
						},
					},
					client: {
						logging: 'warn',
						progress: true,
						overlay: {
							errors: true,
							warnings: false,
						},
					},
					headers: {
						'Access-Control-Allow-Origin': '*',
					},
					proxy: [
						{
							context: ['/api'],
							pathRewrite: { '^/api': '' },
							router: req => {
								let url = `http://localhost:${this.options.port}`
								if (!req.url?.startsWith('/api')) {
									return url
								}
								req.headers.cookie?.split(';').forEach(v => {
									if (v.includes('baseUrl')) {
										let data = decodeURIComponent(v.split('=')[1])
										if (data.includes('http://') || data.includes('https://')) {
											url = data
										} else {
											url = `http://${data}`
										}
									}
								})
								return url
							},
						},
					],
				},
				compiler
			)
			server.startCallback(err => {
				if (!!err) {
					console.log('server start error', err)
				} else {
					this.handleHooks(server)
				}
			})
		} catch (error) {
			console.log('startWebpack:', error)
		}
	}

	build() {
		deleteSync([this.options.output?.path as string])
		webpack(
			{ ...this.webpackConfig, mode: 'production', stats: true },
			(err, stats) => {
				if (!!err || !stats) {
					console.log(err)
					return
				}
				if (stats.hasErrors()) {
					console.log(stats.toString())
				} else {
					console.log('web打包成功')
				}
			}
		)
	}

	handleHooks(server: WebpackDevServer) {
		const { host, port } = server.options
		server.compiler.hooks.done.tap('done', (stats: any) => {
			process.stdout.write(
				process.platform === 'win32' ? '\x1B[2J\x1B[0f' : '\x1B[2J\x1B[3J\x1B[H'
			)
			console.log(
				`\n web项目运行在: http://${this.getIPAdress(
					host
				)}:${port}\n web项目运行在: http://localhost:${port}`
			)
			console.log('\n time:', stats.toJson().time + ' ms')
		})

		server.compiler.hooks.done.tap('error', (stats: any) => {
			stats.compilation.errors.forEach((v: any) => {
				if (typeof v == 'string') {
					console.log('compiler[done]:', v)
				} else {
					console.log('compiler[done]:', v.message)
				}
			})
		})
		// 监听编译中
		server.compiler.hooks.invalid.tap('invalid', () => {
			console.log('编译中...')
		})
	}

	getIPAdress(host?: string) {
		if (!!host) return host
		const interfaces = require('os').networkInterfaces()
		let ipStr = ''
		for (const devName in interfaces) {
			const iface = interfaces[devName]
			for (let i = 0; i < iface.length; i++) {
				let alias = iface[i]
				if (
					alias.family === 'IPv4' &&
					alias.address !== '127.0.0.1' &&
					!alias.internal
				) {
					ipStr = alias.address
				}
			}
		}
		return ipStr
	}

	ipListen(port: number, callback?: (port: number) => void) {
		const server = net.createServer().listen({
			port: port,
		})
		server.on('listening', () => {
			server.close()
			callback && callback(port)
		})

		server.on('error', err => {
			this.ipListen(port + 1, callback)
		})
	}

	getPort() {
		return new Promise<number>((resolve, reject) => {
			this.ipListen(8080, port => {
				resolve(port)
			})
		})
	}
}
