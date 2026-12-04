import { isSealed } from '../../security/isSealed';
import { openText } from '../../security/openText';
import { sealText } from '../../security/sealText';
import { isSecurityKey } from '../../storage/isSecurityKey';
import type { ValueCipher } from '../../storage/ValueCipher';
import { requireDataKey } from './requireDataKey';

export const vaultCipher: ValueCipher = {
  seal: async (name, text) =>
    isSecurityKey(name) ? text : sealText(requireDataKey(), { name, text }),
  open: async (name, text) => (isSealed(text) ? openText(requireDataKey(), { name, text }) : text),
  needsSealing: (name, text) => !isSecurityKey(name) && !isSealed(text),
};
