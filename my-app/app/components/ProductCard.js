import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className='contanir'>
        <h3>{product.name}</h3>
        <p>{product.price}₽</p>
      </div>
    </Link> 
);}
