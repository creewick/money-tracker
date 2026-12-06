import { useContext } from 'react';
import type { CSSProperties } from 'react';
import { cx } from '../cx';
import { CardsStillContext } from './CardsStillContext';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

const DEFAULT_HUE = 250;

type CardWrap = { className: string; style: CSSProperties; 'data-still': boolean };

export function useCardWrap(props: GlassCardProps): CardWrap {
  const still = useContext(CardsStillContext);
  const style = { '--h': props.hue ?? DEFAULT_HUE, '--k': props.chroma ?? 1 };
  return {
    className: cx(styles.wrap, props.warm === true && styles.warm),
    style,
    'data-still': still,
  };
}
