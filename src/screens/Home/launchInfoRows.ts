import type { LaunchInfo } from '../../telegram/LaunchInfo';

export const launchInfoRows: readonly (readonly [string, keyof LaunchInfo])[] = [
  ['Пользователь', 'userName'],
  ['Платформа', 'platform'],
  ['Версия API', 'version'],
  ['Тема', 'colorScheme'],
];
