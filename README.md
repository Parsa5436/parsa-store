<div align="center">
  <h1>🛍️ Parsa Store</h1>
  <p><strong>A Modern, High-Performance E-Commerce Platform</strong></p>
  
  [![Next.js](https://img.shields.io/badge/Next.js-15.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  
  <p>
    <a href="#features">Features</a> •
    <a href="#demo">Demo</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#project-structure">Structure</a>
  </p>
</div>

---

## 📖 About

**Parsa Store** is a cutting-edge e-commerce application built with Next.js 15 and modern web technologies. This project showcases best practices in React development, state management, and UI/UX design, featuring a beautiful parallax hero section, real-time cart management, and a fully responsive design with dark mode support.

## ✨ Features

### 🎨 **Stunning UI/UX**

- **Immersive Parallax Hero Section** - Eye-catching mouse-responsive parallax effect on landing page
- **Dark/Light Mode** - Seamless theme switching with persistent preferences
- **Responsive Design** - Pixel-perfect on mobile, tablet, and desktop
- **Modern Components** - Built with HeroUI component library for consistent, beautiful interfaces

### 🛒 **E-Commerce Functionality**

- **Product Catalog** - Browse products with detailed information and images
- **Smart Shopping Cart** - Add, remove, and adjust quantities with real-time updates
- **Cart Persistence** - Your cart survives page refreshes using session storage
- **Discount System** - Apply promotional codes for special offers
- **Checkout Interface** - Clean, intuitive checkout process

### ⚡ **Performance & Architecture**

- **Server-Side Rendering** - Lightning-fast initial page loads with Next.js 15
- **React Query Integration** - Efficient data fetching, caching, and state synchronization
- **Zustand State Management** - Lightweight, scalable global state with Immer for immutability
- **Optimized Images** - Next.js Image component for automatic optimization
- **TypeScript** - Full type safety across the entire application

### 🎯 **Developer Experience**

- **ESLint & Prettier** - Code quality and formatting enforcement
- **Clean Architecture** - Well-organized folder structure following Next.js best practices
- **Type Safety** - Comprehensive TypeScript definitions
- **Reusable Components** - Modular, maintainable component architecture

---

## 🖼️ Demo

### Home Page - Parallax Hero Section

<p align="center">
  <img src="public/demo/home-page.png" alt="Home Page" width="800">
</p>

> Stunning parallax effect with mouse-responsive layers creates an immersive welcome experience

### Products Page - Light Mode

<p align="center">
  <img src="public/demo/products-page-light.png" alt="Products Light Mode" width="800">
</p>

> Clean, modern product grid with full dark/light mode support

### Products Page - Dark Mode

<p align="center">
  <img src="public/demo/products-page.png" alt="Products Dark Mode" width="800">
</p>

> Elegant dark mode for comfortable browsing in any environment

### Product Detail Page

<p align="center">
  <img src="public/demo/product-page.png" alt="Product Detail" width="800">
</p>

> Detailed product view with image gallery and add-to-cart functionality

### Cart Management

<p align="center">
  <img src="public/demo/product-page-item-added.png" alt="Item Added" width="800">
</p>

> Real-time cart updates with smooth animations

### Shopping Cart

<p align="center">
  <img src="public/demo/cart-page.png" alt="Cart Page" width="800">
</p>

> Comprehensive cart management with quantity controls and discount code application

---

## 🛠️ Tech Stack

### **Frontend Framework**

- **[Next.js 15.3](https://nextjs.org/)** - React framework with App Router and Turbopack
- **[React 18.3](https://reactjs.org/)** - UI library with latest concurrent features
- **[TypeScript 5.6](https://www.typescriptlang.org/)** - Type-safe JavaScript

### **UI & Styling**

- **[HeroUI](https://heroui.com/)** - Premium React component library (40+ components)
- **[TailwindCSS 4.1](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Production-ready animations
- **[react-just-parallax](https://www.npmjs.com/package/react-just-parallax)** - Parallax effects
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Dark mode management

### **State Management & Data Fetching**

- **[Zustand](https://github.com/pmndrs/zustand)** - Lightweight state management
- **[TanStack Query (React Query)](https://tanstack.com/query/)** - Powerful data synchronization
- **[Immer](https://immerjs.github.io/immer/)** - Immutable state updates
- **[Ky](https://github.com/sindresorhus/ky)** - Modern HTTP client
- **[JSON Server](https://github.com/typicode/json-server)** - Mock REST API for development

### **Development Tools**

- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[pnpm](https://pnpm.io/)** - Fast, efficient package manager

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- pnpm (recommended) or npm/yarn
- json-server (for mock API)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/parsa-store.git
   cd parsa-store
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Install JSON Server globally** (if not already installed)

   ```bash
   npm install -g json-server
   ```

4. **Start the JSON Server** (in a separate terminal)

   ```bash
   json-server --watch database/db.json --port 3001
   ```

   This will start the mock API server at `http://localhost:3001`

5. **Run the development server** (in another terminal)

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

6. **Open your browser**
   ```
   Navigate to http://localhost:3000
   ```

### Build for Production

```bash
pnpm build
pnpm start
```

### Additional Setup for pnpm

If using `pnpm`, add this to your `.npmrc` file:

```bash
public-hoist-pattern[]=*@heroui/*
```

Then run `pnpm install` again.

---

## 📁 Project Structure

```
parsa-store/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home page
│   ├── providers.tsx            # React Query & theme providers
│   ├── cart/                    # Shopping cart pages
│   │   ├── page.tsx
│   │   ├── cartItems.tsx
│   │   └── _components/         # Cart-specific components
│   └── products/                # Product pages
│       ├── page.tsx
│       ├── products.tsx
│       ├── _components/         # Product components
│       └── [id]/                # Dynamic product detail pages
├── components/                   # Reusable React components
│   ├── navbar.tsx
│   ├── HeroSection.tsx
│   ├── CartDropdown.tsx
│   └── theme-switch.tsx
├── lib/                         # Utilities & custom hooks
│   └── hooks/
│       ├── api.ts               # API functions
│       ├── useProducts.ts       # Product data hook
│       └── useDiscount.ts       # Discount code hook
├── store/                       # Global state management
│   └── cartStore.ts             # Zustand cart store
├── types/                       # TypeScript type definitions
│   ├── index.ts
│   ├── product.ts
│   └── discount.ts
├── config/                      # Configuration files
│   ├── site.ts                  # Site metadata
│   └── fonts.ts                 # Font configurations
├── database/                    # Mock database
│   └── db.json
├── public/                      # Static assets
│   ├── demo/                    # Screenshot images
│   └── parallax/                # Parallax layer images
└── styles/                      # Global styles
    └── globals.css
```

---

## 🔑 Key Features Implementation

### State Management with Zustand

```typescript
// Lightweight, efficient cart management
const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (id) => {
        /* Immer-powered updates */
      },
      removeItem: (id) => {
        /* ... */
      },
      // ... more cart operations
    }),
    { name: "cart-storage", storage: createJSONStorage(() => sessionStorage) }
  )
);
```

### Server-Side Data Prefetching

```typescript
// Blazing-fast initial loads with React Query
const queryClient = new QueryClient();
await queryClient.prefetchQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
});
```

### Parallax Hero Effect

```typescript
// Immersive multi-layer parallax
<MouseParallax strength={0.08}>
  <div className="hero-content">
    {/* Your content here */}
  </div>
</MouseParallax>
```

---

## 🎯 Performance Optimizations

- ✅ **Image Optimization** - Next.js Image component with automatic WebP conversion
- ✅ **Code Splitting** - Automatic route-based code splitting
- ✅ **Tree Shaking** - Unused code elimination
- ✅ **Cache Management** - Smart caching with React Query
- ✅ **Lazy Loading** - Components and images load on demand
- ✅ **SSR & SSG** - Server-side rendering for optimal SEO and performance

---

## 🎨 Design Highlights

- **Color System** - Carefully crafted color palette with dark mode support
- **Typography** - Custom font configuration with Lobster for headers
- **Spacing** - Consistent spacing system using Tailwind
- **Animations** - Smooth transitions and micro-interactions
- **Accessibility** - ARIA labels and keyboard navigation support

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Parsa5436/parsa-store/issues).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Parsa**

- GitHub: [@Parsa5436](https://github.com/Parsa5436)

---

## 🙏 Acknowledgments

- [HeroUI](https://heroui.com/) for the beautiful component library
- [Next.js](https://nextjs.org/) team for the amazing framework
- [Vercel](https://vercel.com/) for hosting and deployment platform

---

<div align="center">
  <p>If you found this project helpful, please consider giving it a ⭐️!</p>
  <p>Made with ❤️ and React</p>
</div>
