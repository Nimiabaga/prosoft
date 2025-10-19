export default function Footer() {
  return (
    <footer className="mt-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10 relative">
        <div className="absolute inset-0 opacity-15 pointer-events-none"
          style={{backgroundImage:"url('/assets/worldmap-red.jpg')", backgroundSize:"cover", backgroundPosition:"center"}} />
        <div className="relative">
          <h3 className="text-2xl font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-white/90">
            <li>Careers</li><li>About Prosoft</li><li>Partners</li><li>Clients</li><li>Investors</li>
          </ul>
        </div>
        <div className="relative">
          <h3 className="text-2xl font-semibold mb-4">Media Center</h3>
          <ul className="space-y-2 text-white/90"><li>Blog</li><li>Gallery</li></ul>
        </div>
        <div className="relative">
          <h3 className="text-2xl font-semibold mb-4">News and Events</h3>
          <ul className="space-y-2 text-white/90"><li>News</li><li>Events</li></ul>
          <div className="mt-6">
            <p className="mb-2">Subscribe to our Newsletter</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="w-full px-3 py-2 text-black"/>
              <button className="px-4 py-2 bg-primary text-white">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="relative">
          <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>
          <div className="space-y-3 text-white/90">
            <p>Address: 23, Hammed Kasumu Street, Chevy View Estate, Lagos, Nigeria.</p>
            <p>Email: info@prosoft-tech.net</p>
            <p>Telephone: +234 8023102702 or +234 7011491788</p>
            <p>How can we help?</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-white/80 flex flex-wrap gap-x-6 gap-y-2">
          <span>• 2025 Prosoft Technologies Limited</span>
          <span>| Privacy Policy</span><span>| Cookie Policy</span><span>| Terms of Use</span>
        </div>
      </div>
    </footer>
  );
}
