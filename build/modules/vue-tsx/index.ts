import { RuleSetRule } from 'webpack'
import VueTsxTransformer from 'vue-tsx-transformer'

interface VueLoaderOptions {
  es5: boolean
}

const es5 = (options: VueLoaderOptions) => {
  return options.es5 ? { target: 'ES5' } : {}
}

const vueLoader = (options: VueLoaderOptions): RuleSetRule[] => {
	return [
		{
			test: /\.tsx$/,
			use: [
				{
					loader: 'ts-loader',
					options: {
						transpileOnly: true,
						getCustomTransformers: () => ({
							before: [VueTsxTransformer({})],
						}),
						compilerOptions: {
              ...es5(options),
            },
					},
				},
				{
					loader: 'vue-jsx-hot-loader',
				},
			],
		},
		{
			test: /\.ts$/,
			use: [
				{
					loader: 'ts-loader',
					options: {
						transpileOnly: true,
						compilerOptions: {
              ...es5(options),
            },
					},
				},
			],
		},
	]
}

export default vueLoader