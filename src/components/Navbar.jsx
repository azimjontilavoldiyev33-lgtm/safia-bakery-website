import React, { useState, useEffect } from 'react';

function Navbar() {
  const [selectedCity, setSelectedCity] = useState('Tashkent');
  const [selectedLang, setSelectedLang] = useState('O\'zb');
  const [scrolled, setScrolled] = useState(false);

  // Scroll effekti
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    document.getElementById('my_modal_3').close();
  };

  const handleClose = () => {
    document.getElementById('my_modal_3').close();
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+998781134040';
  };

  const languages = [
    { code: 'en', name: 'Eng', fullName: 'English' },
    { code: 'uz', name: 'O\'zb', fullName: 'O\'zbekcha' },
    { code: 'ru', name: 'Рус', fullName: 'Русский' },
    { code: 'kz', name: 'Қазақ', fullName: 'Қазақша' }
  ];

  const handleLanguageChange = (lang) => {
    setSelectedLang(lang.name);
  };

  return (
    <div>
      <nav className={`navbar px-16 py-4 flex justify-around items-center fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black shadow-lg' : 'bg-transparent'
      } text-white`}>

        <div className='flex items-center gap-8'>
          <img src="https://safiabakery.uz/img/logo.svg?v=2" alt="" className='w-[60px]'/>

          {/* City Modal Button */}
          <button
            className="btn btn-neutral"
            onClick={() => document.getElementById('my_modal_3').showModal()}
          >
            📍 {selectedCity}
          </button>

          {/* City Modal */}
          <dialog id="my_modal_3" className="modal">
            <div className="modal-box max-w-3xl">
              <button
                onClick={handleClose}
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              >
                ✕
              </button>

              <h3 className="font-bold text-center text-2xl mb-6 bg-white">Select City</h3>

              {/* UZBEKISTAN */}
              <h2 className="font-bold text-lg mb-3 text-primary"> UZBEKISTAN</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => handleCitySelect('Tashkent')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Tashkent' ? 'text-primary font-bold' : ''}`}
                    >
                      Tashkent
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Ferghana')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Ferghana' ? 'text-primary font-bold' : ''}`}
                    >
                      Ferghana
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Chirchik')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Chirchik' ? 'text-primary font-bold' : ''}`}
                    >
                      Chirchik
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Urgench')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Urgench' ? 'text-primary font-bold' : ''}`}
                    >
                      Urgench
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Bekobod')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Bekobod' ? 'text-primary font-bold' : ''}`}
                    >
                      Bekobod
                    </button>
                  </li>
                </ul>

                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => handleCitySelect('Andijan')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Andijan' ? 'text-primary font-bold' : ''}`}
                    >
                      Andijan
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Bukhara')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Bukhara' ? 'text-primary font-bold' : ''}`}
                    >
                      Bukhara
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Termez')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Termez' ? 'text-primary font-bold' : ''}`}
                    >
                      Termez
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Navai')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Navai' ? 'text-primary font-bold' : ''}`}
                    >
                      Navai
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Djizzak')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Djizzak' ? 'text-primary font-bold' : ''}`}
                    >
                      Djizzak
                    </button>
                  </li>
                </ul>

                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => handleCitySelect('Namangan')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Namangan' ? 'text-primary font-bold' : ''}`}
                    >
                      Namangan
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Karshi')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Karshi' ? 'text-primary font-bold' : ''}`}
                    >
                      Karshi
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Kibray')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Kibray' ? 'text-primary font-bold' : ''}`}
                    >
                      Kibray
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCitySelect('Nukus')}
                      className={`w-full text-left hover:text-primary transition-colors ${selectedCity === 'Nukus' ? 'text-primary font-bold' : ''}`}
                    >
                      Nukus
                    </button>
                  </li>
                </ul>
              </div>

              <div className="divider"></div>

              {/* KAZAKHSTAN */}
              <h2 className="font-bold text-lg mb-3 text-primary"> KAZAKHSTAN</h2>
              <ul className="mb-6">
                <li>
                  <button
                    onClick={() => handleCitySelect('Shimkent')}
                    className={`hover:text-primary transition-colors ${selectedCity === 'Shimkent' ? 'text-primary font-bold' : ''}`}
                  >
                    Shimkent
                  </button>
                </li>
              </ul>

              <div className="divider"></div>

              {/* KAZAKHSTAN ALMATY */}
              <h2 className="font-bold text-lg mb-3 text-primary"> ALMATY</h2>
              <ul>
                <li>
                  <button
                    onClick={() => handleCitySelect('Almaty')}
                    className={`hover:text-primary transition-colors ${selectedCity === 'Almaty' ? 'text-primary font-bold' : ''}`}
                  >
                    Almaty
                  </button>
                </li>
              </ul>
            </div>
          </dialog>
        </div>

        {/* Menu Links */}
        <div>
          <ul className='flex items-center gap-8'>
            <li className="hover:text-amber-400 transition-colors cursor-pointer">About</li>
            <li className="hover:text-amber-400 transition-colors cursor-pointer">Menu</li>
            <li className="hover:text-amber-400 transition-colors cursor-pointer">Our Values</li>
            <li className="hover:text-amber-400 transition-colors cursor-pointer">Locations</li>
            <li className="hover:text-amber-400 transition-colors cursor-pointer">Career</li>
            <li className="hover:text-amber-400 transition-colors cursor-pointer">Catering</li>
          </ul>
        </div>

        {/* Right Side */}
        <div className='flex items-center gap-6'>
          {/* Language Dropdown */}
          <details className="dropdown">
            <summary className="btn btn-sm bg-gray-800 border-gray-700 text-white hover:bg-gray-700">
              {selectedLang}
            </summary>
            <ul className="menu dropdown-content bg-gray-800 text-white rounded-box z-[1] w-40 p-2 shadow-lg mt-2">
              {languages.map((lang) => (
                <li key={lang.code}>
                  <button
                    onClick={() => handleLanguageChange(lang)}
                    className={`hover:bg-gray-700 ${
                      selectedLang === lang.name ? 'bg-gray-700 font-bold' : ''
                    }`}
                  >
                    {lang.name}
                  </button>
                </li>
              ))}
            </ul>
          </details>

          {/* Phone */}
          <div>
            <h3 onClick={handlePhoneClick} className="cursor-pointer hover:text-amber-400 transition-colors">78 113 40 40</h3>
          </div>

          {/* Search Button */}
          <button className="btn btn-ghost btn-circle hover:text-amber-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Hamburger Menu */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle hover:text-amber-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
              <li><a>Homepage</a></li>
              <li><a>Portfolio</a></li>
              <li><a>About</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;