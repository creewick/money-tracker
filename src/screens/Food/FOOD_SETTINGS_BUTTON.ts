import styles from '../../ui/AddButton/AddButton.module.css';

export const FOOD_SETTINGS_BUTTON = {
  type: 'button',
  className: styles.button,
  'aria-label': 'Настройки питания',
  'data-glass': true,
} as const;
