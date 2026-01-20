import 'reflect-metadata';
import { METADATA_KEYS } from '../utils/decoratorUtils';

/**
 * 节流装饰器
 * @param interval 节流间隔时间(ms)
 */
export function Throttle(interval: number = 500) {
  return function (target: any, methodName: string, descriptor: PropertyDescriptor) {
    Reflect.defineMetadata(METADATA_KEYS.NEED_THROTTLE, true, target, methodName);
    Reflect.defineMetadata(METADATA_KEYS.THROTTLE_CONFIG, { interval }, target, methodName);
    return descriptor;
  };
}