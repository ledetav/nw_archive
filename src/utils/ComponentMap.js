// Импортируем все наши блоки
import { TextBlock } from '../components/blocks/TextBlock';
import { ImageCarousel } from '../components/blocks/ImageCarousel';
import { ImageGrid } from '../components/blocks/ImageGrid';
import { InteractivePalette } from '../components/blocks/InteractivePalette';
import { LinksBlock } from '../components/blocks/LinksBlock';
import { CharacterCard } from '../components/blocks/CharacterCard';
import { DividerBlock } from '../components/blocks/DividerBlock';

// Экспортируем словарь: Ключ (строка из JSON) -> Значение (React компонент)
export const ComponentMap = {
  TextBlock: TextBlock,
  ImageCarousel: ImageCarousel,
  ImageGrid: ImageGrid,
  InteractivePalette: InteractivePalette,
  LinksBlock: LinksBlock,
  CharacterCard: CharacterCard,
  DividerBlock: DividerBlock,
  // Сюда будешь добавлять новые компоненты по мере роста проекта!
};