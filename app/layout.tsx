import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata = {
  title: 'Cosmic E-commerce Site',
  description: 'An e-commerce storefront powered by Cosmic'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  // Bucket slug read from server environment
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG || 'your-bucket-slug'
  return (
    <html lang="en">
      <body>
        <Header />
         {children}
        <Footer />
        {/* Dismissible cosmic badge */}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}