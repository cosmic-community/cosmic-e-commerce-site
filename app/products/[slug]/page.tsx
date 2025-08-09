// app/products/[slug]/page.tsx
import { cosmic } from '@/lib/cosmic'
import { Product, Review } from '@/types'
import ReviewCard from '@/components/ReviewCard'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params

  let product: Product | null = null
  let reviews: Review[] = []

  try {
    const response = await cosmic.objects
      .findOne({ type: 'products', slug })
      .props(['slug', 'title', 'metadata'])
      .depth(1)

    product = response.object as Product
  } catch (error: any) {
    if (error?.status === 404) {
      return <h1 className="p-8 text-red-500">Product not found.</h1>
    }
    console.error('Error fetching product:', error)
  }

  // fetch reviews for this product by product id or slug
  if (product && product.id) {
    try {
      const reviewRes = await cosmic.objects
        .find({
          type: 'reviews',
          'metadata.product': product.id
        })
        .props(['slug', 'title', 'metadata'])
        .depth(1)

      reviews = reviewRes.objects as Review[]
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }

  if (!product) {
    return <h1 className="p-8 text-red-500">Product not found or error occurred.</h1>
  }

  return (
    <main className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      {product.metadata?.featured_image && (
        <img
          src={`${product.metadata.featured_image.imgix_url}?w=800&fit=crop&auto=format,compress`}
          alt={product.title}
          className="mb-4 w-full max-w-xl"
        />
      )}
      <p className="mb-2 text-lg">{product.metadata?.description}</p>
      <div className="mb-4 font-semibold">
        Price: $
        {product.metadata?.price}{' '}
        {product.metadata?.on_sale && product.metadata?.sale_price && (
          <>
            <span className="line-through text-gray-500 mr-2">{product.metadata.price}</span>
            <span className="text-red-600">${product.metadata.sale_price}</span>
          </>
        )}
      </div>

      {/* Reviews */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Reviews</h2>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard key={review.slug} review={review} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}