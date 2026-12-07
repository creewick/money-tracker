import { bindShortWords } from '../../domain/overview/bindShortWords';

export const UPLOAD_TIP = {
  title: bindShortWords('Нажмите, чтобы загрузить PDF'),
  text: bindShortWords(
    'Поддерживается Kaspi и Freedom. Данные обрабатываются локально и хранятся в зашифрованном виде на серверах Telegram.',
  ),
};
