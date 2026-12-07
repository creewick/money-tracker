import { bindShortWords } from '../../domain/overview/bindShortWords';

export const UPLOAD_TIP = {
  title: bindShortWords('Загрузи выписку'),
  text: bindShortWords(
    'Поддерживается Kaspi и Freedom. Разбор выписки происходит на устройстве, а результаты хранятся в зашифрованном виде на серверах Telegram.',
  ),
};
