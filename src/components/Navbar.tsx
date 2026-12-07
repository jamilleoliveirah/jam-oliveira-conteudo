import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useContent } from "@/i18n/content";
import { useLang } from "@/i18n/lang";

const LanguageButton = ({ className }: { className?: string }) => {
  const { lang, setLang } = useLang();
  return (
    <Button
      variant="outline"
      onClick={() => setLang(lang === "pt" ? "en" : "pt")}
      className={`rounded-full border-2 bg-white font-semibold hover:bg-white/90 ${className ?? ""}`}
      style={{ borderColor: "#A6A3DA", color: "#A6A3DA" }}
    >
      {lang === "pt" ? "EN English" : "PT Português"}
    </Button>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const t = useContent();

  const menuItems = [
    { name: t.nav.items.projects, href: "#projetos" },
    { name: t.nav.items.blog, href: "#blog" },
    { name: t.nav.items.editorials, href: "#editoriais" },
    { name: t.nav.items.email, href: "#email-marketing" },
    { name: t.nav.items.events, href: "#eventos" },
    { name: t.nav.items.video, href: "#video-script" },
    { name: t.nav.items.ebooks, href: "#ebooks" },
    { name: t.nav.items.social, href: "#redes-sociais" },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // altura do navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 shadow-md" style={{ backgroundColor: '#ECEB67' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <a 
              href="#" 
              className="text-xl font-bold transition-opacity hover:opacity-80"
              style={{ color: '#A6A3DA' }}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {t.nav.brand}
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex lg:items-center gap-3">
            <LanguageButton className="px-4 py-2 text-sm" />
            <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="px-4 py-2 rounded-lg text-base font-medium transition-all hover:bg-white/20 flex items-center gap-2"
                  style={{ color: '#A6A3DA' }}
                >
                  {t.nav.menuLabel}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="w-64 z-50 border-0"
                align="end"
                style={{ backgroundColor: '#ECEB67' }}
              >
                {menuItems.map((item) => (
                  <DropdownMenuItem
                    key={item.name}
                    onClick={(e) => {
                      const anchor = document.createElement('a');
                      anchor.href = item.href;
                      handleClick(e as any, item.href);
                      setDropdownOpen(false);
                    }}
                    className="cursor-pointer py-3 px-4 hover:bg-white/20 focus:bg-white/20"
                    style={{ color: '#A6A3DA' }}
                  >
                    {item.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageButton className="px-3 py-1 text-xs" />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="hover:bg-white/20"
              style={{ color: '#A6A3DA' }}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t" style={{ borderColor: '#A6A3DA20' }}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="block px-3 py-2 rounded-lg text-base font-medium transition-all hover:bg-white/20"
                style={{ color: '#A6A3DA' }}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
