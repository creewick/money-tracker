import { bindShortWords } from '../../domain/overview/bindShortWords';

export const UPLOAD_TIP = {
  title: bindShortWords('Нажми, чтобы загрузить PDF'),
  text: bindShortWords(
    'Поддерживается Kaspi и Freedom. Данные обрабатываются на устройстве и хранятся в зашифрованном виде на серверах Telegram.',
  ),
};
