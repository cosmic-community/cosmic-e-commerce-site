import { cosmic } from '@/lib/cosmic'
import { Product } from '@/types'
import ProductCard from '@/components/ProductCard'

export default async function ProductsPage() {
  let products: Product[] = []
  try {
    const response = await cosmic.objects
      .find({ type: 'products' })
      .props(['slug', 'title', 'metadata'])
      .depth(1)
    products = response.objects as Product[]
  } catch (error) {
    console.error('Error fetching products:', error)
  }

  return (
    <main className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">All Products</h1>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}