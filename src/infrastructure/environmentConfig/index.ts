/**
 * 判断当前属于什么环境
 */
export class EnvironmentConfig {
	static isDevelopment(): boolean {
		return (
			process.env.NODE_ENV === 'dev' || process.env.NODE_ENV === 'development'
		)
	}

	static isProduction(): boolean {
		return process.env.NODE_ENV === 'prod'
	}

	static isTest(): boolean {
		return process.env.NODE_ENV === 'test'
	}
}
