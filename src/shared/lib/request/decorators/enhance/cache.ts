import { METADATA_KEYS } from '../utils/decoratorUtils';
import 'reflect-metadata';

/**
 * 缓存装饰器
 * @param expireTime 缓存有效期(ms)(默认5分钟=300000ms)
 */
export function Cache(expireTime: number = 300000) {
  return function (target: any, methodName: string, descriptor: PropertyDescriptor) {
    Reflect.defineMetadata(METADATA_KEYS.NEED_CACHE, true, target, methodName);
    Reflect.defineMetadata(METADATA_KEYS.CACHE_CONFIG, { expireTime }, target, methodName);
    return descriptor;
  };
}