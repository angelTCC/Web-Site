import { siteConfig } from "../config/config";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      
      {/** Business Name =============== */}
      <h1 className=" text-gray-700 text-xl font-bold">
        {siteConfig.businessName}
      </h1>

      {/** Nav ========================= */}
      <ul className="flex gap-6">
        {siteConfig.navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
