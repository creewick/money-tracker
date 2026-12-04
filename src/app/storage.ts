import { vaultCipher } from '../state/lock/vaultCipher';
import { createStore } from '../storage/createStore';
import { withCipher } from '../storage/withCipher';

export const storage = withCipher(createStore(), vaultCipher);
