import type { ReactNode } from 'react';
import type { CardVariant } from './CardVariant';
import type { CardSize } from '../../domain/summaryLayout/CardSize';
import type { IconName } from '../icons/IconName';

export type GlassCardProps = {
  id?: string;
  title?: string;
  icon?: IconName;
  badge?: string;
  tinted?: boolean;
  hue?: number;
  chroma?: number;
  warm?: boolean;
  label?: string;
  onOpen?: (() => void) | undefined;
  art?: ReactNode;
  artShape?: 'square' | 'wide' | 'fit' | 'spaced' | 'fill' | 'none';
  foot?: ReactNode;
  children?: ReactNode;
  bleed?: boolean;
  side?: boolean;
  bare?: boolean;
  lift?: boolean;
  size?: CardSize;
  small?: CardVariant;
  large?: CardVariant;
};
