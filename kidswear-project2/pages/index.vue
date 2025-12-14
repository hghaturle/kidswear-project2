<template>
  <div>
    <HeroSection />
    <CategoryGrid />
    
    <!-- Featured Products / New Arrivals -->
    <section class="py-16 bg-background">
      <div class="container-custom">
        <div class="flex justify-between items-end mb-12">
          <div>
            <h2 class="text-3xl font-bold mb-2">New Arrivals</h2>
            <p class="text-gray-500">Fresh styles for the season</p>
          </div>
          <NuxtLink to="/products" class="text-primary font-bold hover:text-red-600 transition-colors">View All &rarr;</NuxtLink>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <ProductCard 
            title="Rainbow Stripe Tee" 
            :price="24.00" 
            category="Girls" 
            image="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            badge="New"
          />
          <ProductCard 
            title="Dino Adventure Hoodie" 
            :price="35.00" 
            category="Boys" 
            image="https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
          />
          <ProductCard 
            title="Denim Overalls" 
            :price="42.00" 
            category="Baby" 
            image="https://images.unsplash.com/photo-1522771930-78848d9293e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            badge="Best Seller"
          />
          <ProductCard 
            title="Sunny Day Dress" 
            :price="29.00" 
            category="Girls" 
            image="https://images.unsplash.com/photo-1519241047957-be31d7379a5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
          />
        </div>
      </div>
    </section>

    <!-- Newsletter / Promo -->
    <section class="py-20 bg-primary text-white text-center">
      <div class="container-custom">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">Join the Fun Club!</h2>
        <p class="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Sign up for our newsletter and get 15% off your first order plus exclusive access to new drops.</p>
        <form class="max-w-md mx-auto flex gap-4">
          <input type="email" placeholder="Enter your email" class="flex-grow px-6 py-3 rounded-full text-dark focus:outline-none">
          <button class="bg-dark text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors">Subscribe</button>
        </form>
      </div>
    </section>
  </div>
</template>
