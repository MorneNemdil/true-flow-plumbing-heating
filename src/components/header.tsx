import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/95 backdrop-blur-md shadow-md py-2" 
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <Link to="home" smooth={true} className="cursor-pointer flex items-center gap-2">
          <img 
            src={Logo}
            alt="True Flow Logo" 
            className="h-10 md:h-12 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="text-primary font-bold text-lg leading-none flex gap-[4px]">TRUE <p className="text-orange-600">FLOW</p></span>
            <span className="text-secondary font-medium text-xs tracking-widest uppercase">Plumbing & Heating</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              spy={true}
              activeClass="text-accent border-b-2 border-accent"
              className="text-primary font-medium hover:text-accent cursor-pointer transition-colors py-1"
            >
              {link.name}
            </Link>
          ))}
          <Button className="bg-accent hover:bg-accent/90 text-white rounded-full flex items-center gap-2">
            <Phone size={18} />
            <span className="hidden lg:inline">07938 121221</span>
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
           <a href="tel:01234567890" className="text-accent p-2">
            <Phone size={24} />
          </a>
          <button onClick={() => setIsOpen(!isOpen)} className="text-primary">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border absolute w-full top-full left-0 py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              onClick={() => setIsOpen(false)}
              className="text-primary text-xl font-semibold border-b border-border/50 pb-2"
            >
              {link.name}
            </Link>
          ))}
          <Button className="bg-primary text-white w-full py-6 text-lg mt-2">
            Get an Estimate
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;