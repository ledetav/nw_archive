// Импортируем все наши блоки
import { TextBlock } from '../components/blocks/TextBlock';
import { ImageCarousel } from '../components/blocks/ImageCarousel';
import { InteractivePalette } from '../components/blocks/InteractivePalette';

// Экспортируем словарь: Ключ (строка из JSON) -> Значение (React компонент)
export const ComponentMap = {
  TextBlock: TextBlock,
  ImageCarousel: ImageCarousel,
  InteractivePalette: InteractivePalette,
  // Сюда будешь добавлять новые компоненты по мере роста проекта!
};