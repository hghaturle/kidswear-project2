<template>
  <div class="py-12 bg-background min-h-screen">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold mb-2">All Products</h1>
          <p class="text-gray-500">Showing 12 results</p>
        </div>
        
        <!-- Filters / Sort -->
        <div class="flex gap-4 mt-4 md:mt-0">
          <select class="px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>
          <button class="px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filters
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <ProductCard 
          v-for="i in 8" 
          :key="i"
          :title="['Cool T-Shirt', 'Summer Dress', 'Denim Shorts', 'Cozy Hoodie'][i % 4]" 
          :price="[25, 35, 28, 45][i % 4]" 
          :category="['Boys', 'Girls', 'Unisex', 'Baby'][i % 4]" 
          :image="[
            'https://images.unsplash.com/photo-1519238263496-63f82a0ef963?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1503919545885-724006374382?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1522771930-78848d9293e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
          ][i % 4]"
          :badge="i === 1 ? 'New' : (i === 3 ? 'Sale' : '')"
        />
      </div>
      
      <!-- Pagination -->
      <div class="flex justify-center mt-12">
        <nav class="flex gap-2">
          <button class="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-500">&larr;</button>
          <button class="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold">1</button>
          <button class="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600">2</button>
          <button class="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600">3</button>
          <button class="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-500">&rarr;</button>
        </nav>
      </div>
    </div>
  </div>
</template>
