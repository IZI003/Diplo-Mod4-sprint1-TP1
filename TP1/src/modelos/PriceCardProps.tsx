export type PriceCardProps = {
  title: string;
  price: string | number;
  tag?: string;
  items: string[];
  cta: string;
  featured?: boolean;
  href?: string;
};