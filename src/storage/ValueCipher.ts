export type ValueCipher = {
  seal: (name: string, text: string) => Promise<string>;
  open: (name: string, text: string) => Promise<string>;
  needsSealing: (name: string, text: string) => boolean;
};
