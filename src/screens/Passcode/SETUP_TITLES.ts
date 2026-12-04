import type { SetupTitles } from './SetupTitles';

export const FIRST_SETUP_TITLES: SetupTitles = {
  create: 'Придумайте код-пароль',
  repeat: 'Повторите код-пароль',
  intro: 'Он будет нужен при каждом входе',
};

export const CHANGE_SETUP_TITLES: SetupTitles = {
  create: 'Введите новый код-пароль',
  repeat: 'Повторите новый код-пароль',
  intro: null,
};

export const MISMATCH_MESSAGE = 'Коды не совпадают, попробуйте ещё раз';
