import { Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 border-t border-[color:--color-border-main]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                <span className="font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">Squid</span>
            </div>
            <p className="opacity-50 text-sm leading-relaxed max-w-xs">
              A good design is not only aesthetically pleasing, but also functional.
              It should be able to solve the problem and serve the purpose.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Features</h4>
            <ul className="flex flex-col gap-4 text-sm opacity-50">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Hero</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Feature Box</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Pricing</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Testimonial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Pages</h4>
            <ul className="flex flex-col gap-4 text-sm opacity-50">
              <li><a href="#" className="hover:opacity-100 transition-opacity">About</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Services</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Portfolio</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Links</h4>
            <ul className="flex flex-col gap-4 text-sm opacity-50">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Get Started</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-[color:--color-border-main] gap-6">
          <p className="opacity-30 text-xs">
            © Inkyy.com Figma Design 2022
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
