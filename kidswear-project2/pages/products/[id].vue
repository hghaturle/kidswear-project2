<template>
  <div class="py-12 bg-background min-h-screen">
    <div class="container-custom">
      <!-- Breadcrumbs -->
      <nav class="text-sm text-gray-500 mb-8">
        <NuxtLink to="/" class="hover:text-primary">Home</NuxtLink>
        <span class="mx-2">/</span>
        <NuxtLink to="/products" class="hover:text-primary">Products</NuxtLink>
        <span class="mx-2">/</span>
        <span class="text-dark font-medium">Cool T-Shirt</span>
      </nav>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <!-- Image Gallery -->
        <div class="space-y-4">
          <div class="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
            <img src="https://images.unsplash.com/photo-1519238263496-63f82a0ef963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Product Image" class="w-full h-full object-cover">
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div class="bg-gray-100 rounded-lg overflow-hidden aspect-square cursor-pointer border-2 border-primary">
              <img src="https://images.unsplash.com/photo-1519238263496-63f82a0ef963?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Thumbnail 1" class="w-full h-full object-cover">
            </div>
            <div class="bg-gray-100 rounded-lg overflow-hidden aspect-square cursor-pointer border-2 border-transparent hover:border-gray-300">
              <img src="https://images.unsplash.com/photo-1519238263496-63f82a0ef963?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Thumbnail 2" class="w-full h-full object-cover">
            </div>
            <div class="bg-gray-100 rounded-lg overflow-hidden aspect-square cursor-pointer border-2 border-transparent hover:border-gray-300">
              <img src="https://images.unsplash.com/photo-1519238263496-63f82a0ef963?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Thumbnail 3" class="w-full h-full object-cover">
            </div>
          </div>
        </div>

        <!-- Product Info -->
        <div>
          <span class="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Boys</span>
          <h1 class="text-4xl font-bold mb-4 text-dark">Cool T-Shirt</h1>
          <div class="flex items-center gap-4 mb-6">
            <span class="text-2xl font-bold text-dark">$25.00</span>
            <div class="flex text-yellow-400 text-sm">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span class="text-gray-400 ml-2">(12 reviews)</span>
            </div>
          </div>

          <p class="text-gray-600 mb-8 leading-relaxed">
            This super comfortable t-shirt is perfect for everyday adventures. Made from 100% organic cotton, it's soft on the skin and durable enough for the playground. Features a fun graphic print that kids will love.
          </p>

          <!-- Color Selection -->
          <div class="mb-6">
            <h3 class="font-bold mb-3 text-sm uppercase text-gray-500">Color</h3>
            <div class="flex gap-3">
              <button class="w-8 h-8 rounded-full bg-blue-500 ring-2 ring-offset-2 ring-blue-500"></button>
              <button class="w-8 h-8 rounded-full bg-red-500 hover:ring-2 hover:ring-offset-2 hover:ring-red-500 transition-all"></button>
              <button class="w-8 h-8 rounded-full bg-green-500 hover:ring-2 hover:ring-offset-2 hover:ring-green-500 transition-all"></button>
            </div>
          </div>

          <!-- Size Selection -->
          <div class="mb-8">
            <div class="flex justify-between items-center mb-3">
              <h3 class="font-bold text-sm uppercase text-gray-500">Size</h3>
              <button class="text-primary text-sm font-medium hover:underline">Size Guide</button>
            </div>
            <div class="flex flex-wrap gap-3">
              <button class="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center font-medium hover:border-primary hover:text-primary transition-colors">2Y</button>
              <button class="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center font-medium hover:border-primary hover:text-primary transition-colors">3Y</button>
              <button class="w-12 h-12 rounded-lg bg-primary text-white border border-primary flex items-center justify-center font-bold shadow-md">4Y</button>
              <button class="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center font-medium hover:border-primary hover:text-primary transition-colors">5Y</button>
              <button class="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center font-medium hover:border-primary hover:text-primary transition-colors">6Y</button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-4 mb-8">
            <div class="flex items-center border border-gray-200 rounded-lg">
              <button class="px-4 py-3 text-gray-600 hover:bg-gray-50">-</button>
              <span class="px-4 font-bold">1</span>
              <button class="px-4 py-3 text-gray-600 hover:bg-gray-50">+</button>
            </div>
            <button class="flex-grow btn-primary flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Add to Cart
            </button>
            <button class="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-400 hover:text-red-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          <!-- Features -->
          <div class="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div class="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Free Shipping over $50
            </div>
            <div class="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              30-Day Returns
            </div>
            <div class="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              100% Organic Cotton
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
