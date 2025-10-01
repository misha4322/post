import { products } from '../../../app/lib/products';
import Link from 'next/link';

export default function ProductPage({ params }) {
  const product = products.find(p => p.id === parseInt(params.id));
  
  return (
    <div style={{padding: 20}}>
      <Link href="/">Назад</Link>
      <h1>{product.name}</h1>
      <p>Цена: {product.price} ₽</p>
      <p>{product.desc}</p>
    </div>
  );
}