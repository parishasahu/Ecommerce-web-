export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24">
          
          {/* Brand & Newsletter */}
          <div className="md:col-span-5 lg:col-span-4">
            <h2 className="font-serif text-4xl tracking-widest uppercase mb-8">Aura</h2>
            <p className="text-sm opacity-60 mb-8 max-w-sm leading-relaxed">
              Redefining luxury through the lens of modern tailoring and minimalist design. Subscribe for exclusive editorial content.
            </p>
            <div className="flex border-b border-background/20 pb-2 max-w-sm">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="flex-1 bg-transparent focus:outline-none placeholder:text-background/40 text-xs uppercase tracking-widest"
              />
              <button className="text-xs uppercase tracking-widest hover:opacity-70 transition-opacity">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xs font-medium uppercase tracking-[0.2em] mb-6 opacity-50">Explore</h4>
              <ul className="space-y-4 text-xs uppercase tracking-wider">
                <li><a href="#" className="hover:opacity-70 transition-opacity">The Latest</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Womenswear</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Menswear</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Accessories</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-[0.2em] mb-6 opacity-50">Concierge</h4>
              <ul className="space-y-4 text-xs uppercase tracking-wider">
                <li><a href="#" className="hover:opacity-70 transition-opacity">Styling Service</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Bespoke Tailoring</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Private Viewing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-[0.2em] mb-6 opacity-50">Support</h4>
              <ul className="space-y-4 text-xs uppercase tracking-wider">
                <li><a href="#" className="hover:opacity-70 transition-opacity">Client Care</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Shipping</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Returns</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-[0.2em] mb-6 opacity-50">Legal</h4>
              <ul className="space-y-4 text-xs uppercase tracking-wider">
                <li><a href="#" className="hover:opacity-70 transition-opacity">Terms</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Privacy</a></li>
                <li><a href="#" className="hover:opacity-70 transition-opacity">Cookies</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-background/10 text-[10px] uppercase tracking-[0.2em] opacity-50">
          <p>© 2026 AURA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
