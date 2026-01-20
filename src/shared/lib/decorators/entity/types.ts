/**
 * @Column装饰器配置项类型
 */
export interface ColumnOptions {
  /** 后端原始字段名: 用于字段映射：原始字段→实体字段 */
  name?: string;
  /** 必填校验配置：true=默认提示，object=自定义提示 */
  required?: boolean | { message?: string };
  /** 长度校验配置 */
  length?: { min: number; max: number; message?: string };
  /** 自定义正则格式校验 */
  pattern?: { reg: RegExp; message?: string };
  /** 手机号格式校验 */
  phone?: boolean;
  /** 邮箱格式校验 */
  email?: boolean;
  /** 字段不可变，实例化后禁止修改 */
  immutable?: boolean;
  /** 默认值 在使用实体字段的时候去处理的，比如 A.b 这个时候若b是null或者undefined那么会取这个字段 */
  defaultValue?: any | ((entity: any) => any);
}