import type { Product } from '../types';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const priceFormatter = new Intl.NumberFormat('ja-JP');

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card">
      <Link
        className="card-link"
        to={`/product/${product.id}`}
        aria-label={`${product.name}の詳細を見る`}
      >
        <div className="card__imagewrap">
          <img
            className="card__image"
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
          />
        </div>
        <div className="card__body">
          <h2 className="card__name">{product.name}</h2>
          <p className="card__description">{product.description}</p>
          <p className="card__price">
            ¥{priceFormatter.format(product.price)}
            <span className="card__tax">税込</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
