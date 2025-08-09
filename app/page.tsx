import { cosmic } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import CollectionCard from '@/components/CollectionCard'
import { Product, Collection } from '@/types'

export default async function HomePage() {
  // Fetch a few products
  let products: Product[] = []
  let collections: Collection[] = []

  try {
    const productRes = await cosmic.objects
      .find({
        type: 'products'
      })
      .props(['slug', 'title', 'metadata'])
      .limit(3)
      .depth(1)

    products = productRes.objects as Product[]
  } catch (error) {
    // handle or log
    console.error('Error fetching products:', error)
  }

  try {
    const collectionRes = await cosmic.objects
      .find({
        type: 'collections'
      })
      .props(['slug', 'title', 'metadata'])
      .limit(2)
      .depth(1)

    collections = collectionRes.objects as Collection[]
  } catch (error) {
    console.error('Error fetching collections:', error)
  }

  return (
    <main className="p-4 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Welcome to Our Store</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {collections.map((col) => (
            <CollectionCard key={col.slug} collection={col} />
          ))}
        </div>
      </section>
    </main>
  )
}