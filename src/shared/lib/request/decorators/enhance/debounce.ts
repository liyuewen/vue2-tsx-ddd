import 'reflect-metadata';
import { METADATA_KEYS } from '../utils/decoratorUtils';

/**
 * 防抖装饰器
 * @param delay 防抖延迟时间(ms)
 */
export function Debounce(delay: number = 300) {
  return function (target: any, methodName: string, descriptor: PropertyDescriptor) {
    // 仅存储“需要防抖”的标识和配置到元数据
    Reflect.defineMetadata(METADATA_KEYS.NEED_DEBOUNCE, true, target, methodName);
    Reflect.defineMetadata(METADATA_KEYS.DEBOUNCE_CONFIG, { delay }, target, methodName);
    return descriptor;
  };
}