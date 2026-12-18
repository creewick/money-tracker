import { TitleBar } from '../TitleBar/TitleBar';
import type { TitleBarProps } from '../TitleBar/TitleBarProps';
import { TWO_COLUMNS_QUERY } from '../TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../useMediaQuery';
import { PageAside } from './PageAside';
import { PageBody } from './PageBody';
import type { PageProps } from './PageProps';
import styles from './Page.module.css';

export function Page(props: PageProps): React.JSX.Element {
  const split = useMediaQuery(TWO_COLUMNS_QUERY) && props.aside !== undefined;
  return (
    <div className={props.accessory === undefined ? undefined : styles.withAccessory}>
      <PageBody {...props} split={split} />
      {split ? <PageAside>{props.aside}</PageAside> : null}
      <TitleBar {...titleProps(props)} />
    </div>
  );
}

function titleProps({ title, center, accessory, start, end }: PageProps): TitleBarProps {
  return { title, center, accessory, start, end };
}
