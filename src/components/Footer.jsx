<footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Logo and Description */}
            <div>
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-2">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <span className="text-white text-lg font-bold">Kenko</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered digital health vault for the future of healthcare.
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">Product</h3>
              <ul className="space-y-1 text-sm">
                <li><a href="/features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="/security" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="/abdm" className="hover:text-white transition-colors">ABDM Integration</a></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">Company</h3>
              <ul className="space-y-1 text-sm">
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/careers" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">Legal</h3>
              <ul className="space-y-1 text-sm">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/hipaa" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-6 pt-4 text-center text-sm">
            <p>© 2025 Kenko. All rights reserved. Built for better healthcare.</p>
          </div>
        </div>
      </footer>