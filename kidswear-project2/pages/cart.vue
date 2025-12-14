<template>
  <div class="py-12 bg-background min-h-screen">
    <div class="container-custom">
      <h1 class="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Cart Items -->
        <div class="flex-grow">
          <div class="bg-white rounded-2xl shadow-sm p-6 mb-4">
            <div class="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
              <div class="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1519238263496-63f82a0ef963?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Product" class="w-full h-full object-cover">
              </div>
              <div class="flex-grow">
                <div class="flex justify-between items-start mb-1">
                  <h3 class="font-bold text-dark">Cool T-Shirt</h3>
                  <span class="font-bold text-dark">$25.00</span>
                </div>
                <p class="text-sm text-gray-500 mb-2">Size: 4Y | Color: Blue</p>
                <div class="flex justify-between items-center">
                  <div class="flex items-center border border-gray-200 rounded-md">
                    <button class="px-2 py-1 text-gray-600 hover:bg-gray-50">-</button>
                    <span class="px-2 text-sm font-bold">1</span>
                    <button class="px-2 py-1 text-gray-600 hover:bg-gray-50">+</button>
                  </div>
                  <button class="text-red-500 text-sm hover:underline">Remove</button>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
              <div class="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1522771930-78848d9293e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Product" class="w-full h-full object-cover">
              </div>
              <div class="flex-grow">
                <div class="flex justify-between items-start mb-1">
                  <h3 class="font-bold text-dark">Denim Overalls</h3>
                  <span class="font-bold text-dark">$42.00</span>
                </div>
                <p class="text-sm text-gray-500 mb-2">Size: 12M | Color: Denim</p>
                <div class="flex justify-between items-center">
                  <div class="flex items-center border border-gray-200 rounded-md">
                    <button class="px-2 py-1 text-gray-600 hover:bg-gray-50">-</button>
                    <span class="px-2 text-sm font-bold">1</span>
                    <button class="px-2 py-1 text-gray-600 hover:bg-gray-50">+</button>
                  </div>
                  <button class="text-red-500 text-sm hover:underline">Remove</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="lg:w-96 flex-shrink-0">
          <div class="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h2 class="text-xl font-bold mb-6">Order Summary</h2>
            <div class="space-y-4 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>$67.00</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span class="text-green-500">Free</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$5.36</span>
              </div>
              <div class="border-t border-gray-100 pt-4 flex justify-between font-bold text-lg text-dark">
                <span>Total</span>
                <span>$72.36</span>
              </div>
            </div>
            <button class="w-full btn-primary py-3 mb-4">Checkout</button>
            <p class="text-xs text-center text-gray-400">Secure Checkout powered by Stripe</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
