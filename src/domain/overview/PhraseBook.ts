export type PhraseBook = Readonly<
  Record<string, readonly (readonly [title: string, text: string])[]>
>;
