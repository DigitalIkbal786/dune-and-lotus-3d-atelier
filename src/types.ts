import type { SizeOption, SwatchOption } from './data/products';

export type PageRoute =
  | 'home'
  | 'collections'
  | 'product'
  | 'craft'
  | 'care'
  | 'contact'
  | 'checkout';

export interface CartItem {
  swatch: SwatchOption;
  size: SizeOption;
  qty: number;
  title?: string;
}
