import { DYNAMIC_TYPE } from './DYNAMIC_TYPE';

export function rootSizeForBody(bodySize: number): number {
  return (DYNAMIC_TYPE.designRootSize * bodySize) / DYNAMIC_TYPE.designBodySize;
}
