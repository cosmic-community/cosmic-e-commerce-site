# Cosmic E-commerce Site

This Next.js application showcases an e-commerce storefront using your existing Cosmic bucket. It displays products, collections, and corresponding reviews, all pulled dynamically from Cosmic.

• Dynamic routing for products and collections.  
• Responsive design using Tailwind CSS.  
• Integrated listing and detail pages for the main content types.  

## Features
1. Fetches real product and collection data from your Cosmic bucket.  
2. Displays products with images, descriptions, pricing, and more.  
3. Includes user reviews in product detail pages.  
4. Uses Next.js App Router for server components and improved performance.  
5. Built with TypeScript, ensuring strongly typed data from your Cosmic bucket.  
6. Includes a “Built with Cosmic” badge with UTM tracking.

## Clone this Bucket and Code Repository

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Bucket and Code Repository](https://img.shields.io/badge/Clone%20this%20Bucket-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=68979dce2987c1a81b77a86c&clone_repository=6897d70dab414af5716eae2d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt
> "Design a content model for an e-commerce store with products, collections, and customer reviews"

### Code Generation Prompt
> Build a Next.js website that uses my existing objects in this bucket

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
• Next.js 15  
• React 18  
• TypeScript  
• Tailwind CSS  
• Cosmic JavaScript SDK

## Getting Started

### Prerequisites
• Node.js / Bun environment  
• A Cosmic account with access to your bucket’s slug and read key  

### Installation
1. Clone/Download the repository.  
2. Create a .env (or server config) in your hosting platform with:
   - COSMIC_BUCKET_SLUG  
   - COSMIC_READ_KEY  
   - COSMIC_WRITE_KEY (if write operations are needed)  
3. Run:
   • bun install  
   • bun run dev  

Visit http://localhost:3000 to see the site.

## Cosmic SDK Examples
Data is fetched using the official Cosmic SDK:
```ts
import { cosmic } from '@/lib/cosmic'

async function getProducts() {
  const data = await cosmic.objects
    .find({ type: 'products' })
    .props(['slug', 'title', 'metadata'])
    .depth(1)

  return data.objects
}
```

## Cosmic CMS Integration
Your cosmic bucket is referenced throughout the application. Objects of type “products”, “collections”, and “reviews” are fetched. Adjust or customize queries in lib/cosmic.ts or anywhere you need data.  

## Deployment Options
• Deploy on Vercel for tight Next.js integration  
• Deploy on Netlify or your own server.  
• Provide the same environment variables in your hosting platform.  
• This application includes type-check scripts to ensure builds won’t fail due to type errors.

<!-- README_END -->