export interface NavLink {
  name: string;
  href: string;
}

export interface SiteConfig {
  businessName: string;
  navLinks: NavLink[];
}

export const siteConfig: SiteConfig = {
  businessName: "Panadería Dulce Hogar",
  navLinks: [
    { name: "Inicio", href: "/" },
    { name: "Productos", href: "/productos" },
    { name: "Contacto", href: "/contacto" },
  ],
};
