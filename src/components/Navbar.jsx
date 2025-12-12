import { useState, useEffect } from "react";

const Navbar = () => {
  const [active, setActive] = useState(false);

  useEffect(()=> {
    const handleScroll = () => {
        if (window.scrollY > 150) {
          setActive(true);  
        } else {
            setActive(false);
        }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
        window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="navbar py-7 flex items-center justify-between">
     <div className="logo">
        <h1 className="text-3xl font-bold bg-white text-black p-1 md:bg-transparent
         md:text-white">Portofolio</h1>
     </div>
     <ul className={`menu flex items-center gap-4 fixed left-1/2 -translate-x-1/2 z-50
      bg-white/30 backdrop-blur-md p-4 rounded-full
      transition-all duration-300 ease-in-out
      ${active ? "top-5 opacity-100" : "-top-20 opacity-0"} md:static md:translate-x-0 
      md:bg-transparent md:p-0 md:rounded-none md:shadow-none
      md:opacity-100 md:top-0`}
      >
        <li>
            <a href="#" className="sm:text-lg text-base font-medium">Beranda</a>
        </li>
        <li>
            <a href="#" className="sm:text-lg text-base font-medium">Tentang</a>
        </li>
        <li>
            <a href="#" className="sm:text-lg text-base font-medium">Proyek</a>
        </li>
        <li>
            <a href="#" className="sm:text-lg text-base font-medium">Kontak</a>
        </li>
     </ul>
    </div>
  )
}

export default Navbar