import dotenv from 'dotenv'
import dotenvExpand from 'dotenv-expand'
import path from 'path'

export function loadEnv(type: 'dev' | 'prod' | (string & {}) = 'dev') {
	const envPath = path.resolve(
		process.cwd(),
		`.env.${type || process.env.NODE_ENV}`
	)

	const envConfig = dotenv.config({ path: envPath })
	if (envConfig.error) {
		throw new Error(`没有找到环境文件 .env.${type}: ${envConfig.error.message}`)
	}

	dotenvExpand.expand(envConfig)

	return {
		...envConfig.parsed
	}
}
