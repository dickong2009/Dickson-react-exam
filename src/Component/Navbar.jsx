import React from 'react';

const Navbar = () => {
  const links = ["Home", "About", "Resume", "Services", "Projects", "Contact"];

  return (
    <nav className="fixed w-full bg-black/80 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5 text-white">
        <h1 className="font-bold text-xl text-yellow-500">Clark</h1>

        <ul className="flex gap-6">
          {links.map(link => (
            <li
              key={link}
              className="cursor-pointer hover:text-yellow-500 transition"
            >
              {link}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;