import React from 'react'

const Footer = () => {
  return (
    <section>


<footer class="bg-gray-900 text-white py-6">
  <div class="container mx-auto px-4">
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
      
      <div>
        <h2 class="text-xl font-semibold mb-3">About Us</h2>
        <p class="text-sm text-gray-400">
          We provide quality services and solutions to our customers with full dedication.
        </p>
      </div>

      
      <div>
        <h2 class="text-xl font-semibold mb-3">Quick Links</h2>
        <ul class="space-y-2">
          <li><a href="#" class="hover:text-blue-400">Home</a></li>
          <li><a href="#" class="hover:text-blue-400">Services</a></li>
          <li><a href="#" class="hover:text-blue-400">Contact</a></li>
          <li><a href="#" class="hover:text-blue-400">About</a></li>
        </ul>
      </div>



             <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-gray-400">📍 123 Street, Dhaka, Bangladesh</p>
        <p className="text-gray-400">📞 +880 1924470588</p>
          <p className="text-gray-400">✉️ support@mywebsite.com</p>
        </div>


      
      <div>
        <h2 class="text-xl font-semibold mb-3">Follow Us</h2>
        <div class="flex justify-center md:justify-start space-x-4">
          <a href="#" class="hover:text-blue-400">Facebook</a>
          <a href="#" class="hover:text-blue-400">Twitter</a>
          <a href="#" class="hover:text-blue-400">Instagram</a>
        </div>
      </div>
    </div>


    <div class="mt-6 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
      © 2025 Your Company. All rights reserved.
    </div>
  </div>
</footer>

      







    </section>
  )
}

export default Footer