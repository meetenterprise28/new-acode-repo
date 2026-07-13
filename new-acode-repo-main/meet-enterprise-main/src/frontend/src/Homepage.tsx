import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const products = [
    {
      title: 'Premium T-Shirt',
      price: 999,
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    },
    {
      title: 'Street Hoodie',
      price: 1499,
      image:
        'https://images.unsplash.com/photo-1503341504253-dff4815485f1',
    },
  ]

  return (
    <div>
      <Navbar />

      <div className='pt-24 px-4'>
        <div className='bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 mb-8'>
          <h1 className='text-4xl font-bold'>Meet Enterprises</h1>
          <p className='mt-3 text-slate-200'>
            Modern Ecommerce Platform
          </p>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          {products.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
      </div>
    </div>
  )
}