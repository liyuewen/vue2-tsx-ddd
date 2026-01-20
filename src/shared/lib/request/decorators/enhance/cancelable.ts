import 'reflect-metadata';
import { METADATA_KEYS } from '../utils/decoratorUtils';

/**
 * 取消重复请求装饰器
 * 标记当前方法需要开启重复请求取消功能
 */
export function Cancelable() {
  return function (target: any, methodName: string, descriptor: PropertyDescriptor) {
    Reflect.defineMetadata(METADATA_KEYS.NEED_CANCEL, true, target, methodName);
    return descriptor;
  };
}