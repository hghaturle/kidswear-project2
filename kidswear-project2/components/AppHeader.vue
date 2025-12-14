<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container-custom py-4 flex justify-between items-center">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2 group">
        <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
          K
        </div>
        <span class="font-display font-bold text-2xl text-dark tracking-tight">Kidswear</span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        <NuxtLink to="/" class="font-medium hover:text-primary transition-colors">Home</NuxtLink>
        <NuxtLink to="/products?category=boys" class="font-medium hover:text-primary transition-colors">Boys</NuxtLink>
        <NuxtLink to="/products?category=girls" class="font-medium hover:text-primary transition-colors">Girls</NuxtLink>
        <NuxtLink to="/products?category=baby" class="font-medium hover:text-primary transition-colors">Baby</NuxtLink>
        <NuxtLink to="/products?category=sale" class="font-medium text-primary hover:text-red-600 transition-colors">Sale</NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Search">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <NuxtLink to="/cart" class="p-2 hover:bg-gray-100 rounded-full transition-colors relative" aria-label="Cart">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span class="absolute top-0 right-0 bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">2</span>
        </NuxtLink>
        <button class="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>
