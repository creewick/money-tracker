export type PasscodeEntry = {
  code: string;
  shaking: boolean;
  press: (digit: string) => void;
  erase: () => void;
  stopShaking: () => void;
};
