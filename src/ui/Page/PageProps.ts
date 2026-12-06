import type { ReactNode } from 'react';
import type { TitleBarProps } from '../TitleBar/TitleBarProps';

export type PageProps = TitleBarProps & { aside?: ReactNode; children?: ReactNode; snug?: boolean };
