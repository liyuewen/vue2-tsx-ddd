import path from 'path'
import { DefinePlugin } from 'webpack'
import WebpackRun from 'bin/webpackRun'
import { loadEnv } from 'utils'

export const resolveRoot = (relativePath: string) =>
	path.resolve(process.cwd(), relativePath)

const webpackRun = new WebpackRun({
	context: resolveRoot('src'),
	entry: resolveRoot('src/app/start.ts'),
	dev: process.env.NODE_ENV === 'dev',
	output: {
		path: resolveRoot('dist'),
		filename: 'js/[name].[contenthash:8].js',
		chunkFilename: 'js/p_[name]_index.[contenthash:8].async.js',
		assetModuleFilename: 'assets/[name].[hash][ext]',
	},
	optimization: {
		splitChunks: {
			chunks: 'all',
			cacheGroups: {
				vendor: {
					test: /[\\/]node_modules[\\/](vue|vue-router|axios)[\\/]/,
					name: 'vendor-vue',
					chunks: 'all',
				},
				commons: {
					test: /[\\/]src[\\/]components[\\/]/,
					name: 'commons',
					chunks: 'all',
					minChunks: 1, // 被2个以上chunk引用的组件
				},
			},
		},
		minimize: false,
	},
	plugins: [new DefinePlugin({ 'process.env': JSON.stringify(loadEnv()) })],
})

if (process.env.NODE_ENV === 'dev') {
	webpackRun.start()
} else {
	webpackRun.build()
}
