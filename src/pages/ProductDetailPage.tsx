import { Link, useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { products } from '../data/products';

const priceFormatter = new Intl.NumberFormat('ja-JP');

export function ProductDetailPage() {
  const { id } = useParams();
  const parsedId = Number(id);
  const product = Number.isInteger(parsedId)
    ? products.find((item) => item.id === parsedId)
    : undefined;

  return (
    <div className="app">
      <Header productCount={products.length} />

      <main className="main">
        {!product ? (
          <section className="detail">
            <h2 className="detail__missing-title">商品が見つかりませんでした</h2>
            <p className="detail__missing-text">
              指定された商品 ID に対応する商品は存在しません。
            </p>
            <Link className="detail__backlink" to="/">
              一覧へ戻る
            </Link>
          </section>
        ) : (
          <section className="detail">
            <Link className="detail__backlink" to="/">
              一覧へ戻る
            </Link>
            <article className="detail__card">
              <div className="detail__imagewrap">
                <img
                  className="detail__image"
                  src={product.imageUrl}
                  alt={product.name}
                />
              </div>
              <div className="detail__body">
                <h2 className="detail__name">{product.name}</h2>
                <p className="detail__description">{product.description}</p>
                <p className="detail__price">
                  ¥{priceFormatter.format(product.price)}
                  <span className="detail__tax">税込</span>
                </p>
              </div>
            </article>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Outdoor eShop — GitHub Copilot ワークショップ用サンプル</p>
      </footer>
    </div>
  );
}
