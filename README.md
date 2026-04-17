# StayFinder - Airbnb Clone Marketplace

![App Preview](https://imgix.cosmicjs.com/ae9929b0-3a1a-11f1-9280-bf44b40df479-autopilot-photo-1438761681033-6461ffad8d80-1776402169725.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern Airbnb clone built with Next.js 16 and Cosmic CMS. Browse unique stays, meet hosts, explore categories, and read guest reviews.

## Features

- 🏡 Beautiful property listings with image galleries
- 🏷️ Category-based browsing (Beachfront, Mountain, City, etc.)
- 👤 Host profiles with superhost recognition
- ⭐ Guest reviews with star ratings
- 📱 Fully responsive design
- 🖼️ Optimized images via imgix
- ⚡ Server-side rendering for performance
- 🎨 Modern UI inspired by Airbnb

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=69e1be83d30d28d18387c750&clone_repository=69e1bfa7d30d28d18387c78b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online marketplace with product listings, seller profiles, categories, and customer reviews.
> 
> User instructions: Airbnb clone"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Marketplace". The content is managed in Cosmic CMS with the following object types: categories, hosts, listings, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: Airbnb clone

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless content management
- **@cosmicjs/sdk** - Official Cosmic SDK

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- A Cosmic account with a configured bucket

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables (already configured for you):
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

## Cosmic SDK Examples

### Fetching Listings
```typescript
const response = await cosmic.objects
  .find({ type: 'listings' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Listing
```typescript
const response = await cosmic.objects
  .findOne({ type: 'listings', slug: 'listing-slug' })
  .depth(1)
```

## Cosmic CMS Integration

This app leverages Cosmic CMS for all content management including listings, hosts, categories, and reviews. All data is fetched server-side for optimal performance.

## Deployment Options

- **Vercel**: Connect your repo and add environment variables
- **Netlify**: Deploy with build command `bun run build`

<!-- README_END -->