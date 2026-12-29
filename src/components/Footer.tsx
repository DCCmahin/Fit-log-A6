import Image from 'next/image';
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 container mx-auto ">
      <nav>
        <div className='flex gap-3 '>
          <Image src="/assets/logo.png"
            alt="Fit Log logo"
            width={20}
            height={20}
          />

          <p className='font-bold '>FITLOGO</p>
        </div>
      </nav>

      <nav className='ms-auto'>
        <p className='text-blue-950'> © 2026 FitLog — Workout Library.
          Train hard, log honest.</p>

      </nav>
    </footer>
  );
};

export default Footer;