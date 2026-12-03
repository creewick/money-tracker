import { useOpenScreen } from '../../app/useOpenScreen';
import type { Category } from '../../domain/categories/Category';
import { IconChip } from '../../ui/IconChip/IconChip';
import { TileText } from './TileText';
import styles from '../../ui/Tile/Tile.module.css';

export function CategoryTile({ category }: { category: Category }): React.JSX.Element {
  const openEditor = useOpenScreen({ name: 'category', categoryId: category.id });
  return (
    <button type="button" className={styles.tile} onClick={openEditor}>
      <IconChip color={category.color} icon={category.icon} />
      <TileText name={category.name} />
    </button>
  );
}
