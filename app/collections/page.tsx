import { cosmic } from '@/lib/cosmic'
import { Collection } from '@/types'
import CollectionCard from '@/components/CollectionCard'

export default async function CollectionsPage() {
  let collections: Collection[] = []

  try {
    const response = await cosmic.objects
      .find({ type: 'collections' })
      .props(['slug', 'title', 'metadata'])
      .depth(1)

    collections = response.objects as Collection[]
  } catch (error) {
    console.error('Error fetching collections:', error)
  }

  return (
    <main className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Collections</h1>
      {collections.length === 0 ? (
        <p>No collections found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {collections.map((collection) => (
            <CollectionCard key={collection.slug} collection={collection} />
          ))}
        </div>
      )}
    </main>
  )
}