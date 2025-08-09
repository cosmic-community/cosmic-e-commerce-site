// app/collections/[slug]/page.tsx
import { cosmic } from '@/lib/cosmic'
import { Collection, Product } from '@/types'
import ProductCard from '@/components/ProductCard'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params

  let collection: Collection | null = null
  let products: Product[] = []

  try {
    const res = await cosmic.objects
      .findOne({
        type: 'collections',
        slug
      })
      .props(['slug', 'title', 'metadata'])
      .depth(1)

    collection = res.object as Collection
  } catch (error: any) {
    if (error?.status === 404) {
      return <h1 className="p-8 text-red-500">Collection not found.</h1>
    }
    console.error('Error fetching collection:', error)
  }

  if (!collection) {
    return <h1 className="p-8 text-red-500">Collection not found or error occurred.</h1>
  }

  // If the collection references specific products, we can either use that
  // or we can fetch products that have that collection's ID in their "metadata.collections"
  // For now, let's do a second approach:
  try {
    const productRes = await cosmic.objects
      .find({
        type: 'products',
        'metadata.collections': collection.id
      })
      .props(['slug', 'title', 'metadata'])
      .depth(1)

    products = productRes.objects as Product[]
  } catch (err) {
    console.error('Error fetching products in collection:', err)
  }

  return (
    <main className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{collection.title}</h1>
      {collection.metadata?.featured_image && (
        <img
          src={`${collection.metadata.featured_image.imgix_url}?w=800&fit=crop&auto=format,compress`}
          alt={collection.title}
          className="mb-4 w-full max-w-xl"
        />
      )}
      <p className="mb-6">{collection.metadata?.description}</p>

      <section>
        <h2 className="text-xl font-semibold mb-4">Products in this Collection</h2>
        {products.length === 0 ? (
          <p>No products found in this collection.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}