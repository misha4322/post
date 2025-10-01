import { products } from '../app/lib/products';
import ProductCard from '../app/components/ProductCard'

export default function Home() {
  return (
    <div style={{padding: 20}}>
      <div style={{display: 'grid', gap: 20}}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}