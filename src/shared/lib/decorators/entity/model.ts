import { METADATA_KEY_COLUMN_FIELDS, METADATA_KEY_COLUMN } from './config'
import { ColumnOptions } from './types'

/**
 * 实体映射类装饰器：仅做字段自动映射（无校验逻辑）
 * 核心：继承原始类，保留所有原有逻辑，仅增强「原始数据→实体字段」的别名映射能力
 */
export function Model() {
	return function <T extends { new (...args: any[]): {} }>(OriginalClass: T) {
		return class extends OriginalClass {
			constructor(...args: any[]) {
				super(...args)
				const plainData = args[0] || {}
				this._mapFields(plainData)
			}

			private _mapFields(plainData: Record<string, any>): void {
				// 获取当前类标记了的字段列表
				const fields =
					Reflect.getMetadata(METADATA_KEY_COLUMN_FIELDS, OriginalClass) || []

				fields.forEach((field: string) => {
					// 获取字段的Column配置
					const columnOptions: ColumnOptions =
						Reflect.getMetadata(
							`${METADATA_KEY_COLUMN}:${field}`,
							OriginalClass
						) || {}

					// 处理字段别名：配置的name优先，无配置则去掉私有属性的下划线（_name → name）
					const plainFieldName = columnOptions.name || field.replace(/^_/, '')
					// 从原始数据中取值（无值则不赋值，保留原有构造函数的默认值）
					const plainValue = plainData[plainFieldName]

					// 仅当原始数据有值时，赋值到实体字段（兼容私有属性）
					if (plainValue !== undefined && plainValue !== null) {
						Reflect.set(this, field, plainValue)
					}
				})
			}
		}
	}
}
