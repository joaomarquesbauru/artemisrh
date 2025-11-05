import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const menuItems = [
    {
      label: "Sobre",
      href: "#sobre",
      submenu: [
        { label: "A Nova Era do RH", href: "#sobre" },
        { label: "Quem sou eu", href: "#quem-sou" },
      ],
    },
    {
      label: "Conteúdo",
      href: "#conteudo",
      submenu: [
        { label: "O que você vai aprender", href: "#conteudo" },
        { label: "Semanas do treinamento", href: "#conteudo" },
      ],
    },
    {
      label: "Benefícios",
      href: "#por-que",
      submenu: [
        { label: "Por que participar", href: "#por-que" },
        { label: "Para quem é", href: "#para-quem" },
      ],
    },
    {
      label: "Depoimentos",
      href: "#depoimentos",
    },
    {
      label: "Preço",
      href: "#preco",
      submenu: [
        { label: "Investimento e Benefícios", href: "#preco" },
        { label: "O que está incluso", href: "#preco" },
      ],
    },
  ];

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-purple-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            <span className="font-bold text-purple-300">RH 5.0</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  className="flex items-center space-x-1 px-4 py-2 text-sm text-gray-400 hover:text-purple-300 transition-colors rounded-lg hover:bg-purple-500/10"
                >
                  <span>{item.label}</span>
                  {item.submenu && (
                    <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                  )}
                </a>

                {/* Desktop Dropdown */}
                {item.submenu && (
                  <div className="absolute left-0 mt-0 w-48 bg-background/95 backdrop-blur-md border border-purple-500/20 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    {item.submenu.map((subitem) => (
                      <a
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm text-gray-400 hover:text-purple-300 hover:bg-purple-500/10 transition-colors"
                      >
                        {subitem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-purple-300 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-4">
            {menuItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => {
                    if (item.submenu) {
                      toggleDropdown(item.label);
                    } else {
                      setIsMobileMenuOpen(false);
                    }
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-colors text-left"
                >
                  <a href={item.href} className="flex-1" onClick={(e) => {
                    if (item.submenu) {
                      e.preventDefault();
                    }
                  }}>
                    <span>{item.label}</span>
                  </a>
                  {item.submenu && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Mobile Dropdown */}
                {item.submenu && openDropdown === item.label && (
                  <div className="bg-purple-500/5 border-l-2 border-purple-500/30 ml-2 mt-2 space-y-1 rounded-lg">
                    {item.submenu.map((subitem) => (
                      <a
                        key={subitem.label}
                        href={subitem.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-6 py-2 text-sm text-gray-400 hover:text-purple-300 transition-colors"
                      >
                        {subitem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
