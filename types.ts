export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at?: string
  modified_at?: string
}

// Product type
export interface Product extends CosmicObject {
  type: 'products'
  metadata: {
    sku?: string
    price?: number
    sale_price?: number | null
    description?: string
    featured_image?: {
      url: string
      imgix_url: string
    }
    gallery?: {
      url: string
      imgix_url: string
    }[]
    inventory?: number
    on_sale?: boolean
    collections?: Collection[] | string[]
    attributes?: Record<string, any>
    average_rating?: number
  }
}

// Collection type
export interface Collection extends CosmicObject {
  type: 'collections'
  metadata: {
    name?: string
    description?: string
    featured_image?: {
      url: string
      imgix_url: string
    }
    products?: Product[] | string[]
  }
}

// Review type
export interface Review extends CosmicObject {
  type: 'reviews'
  metadata: {
    product?: Product | string
    author_name?: string
    author_email?: string
    rating?: number
    content?: string
    approved?: boolean
    created_at?: string
  }
}