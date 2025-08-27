import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Separator } from "../../components/ui/separator";

// Desktop gallery images
const desktopGalleryImages = [
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-2-1.png",
    width: "661px",
    height: "496px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-1-1.png",
    width: "662px",
    height: "882px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-20-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-3-1.png",
    width: "661px",
    height: "496px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-7-1.png",
    width: "661px",
    height: "930px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-18-1.png",
    width: "661px",
    height: "496px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-19-1.png",
    width: "662px",
    height: "882px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-17-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-6-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-11-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping--1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-16-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-12-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-4-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-14-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-13-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-15-1.png",
    width: "661px",
    height: "661px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-8-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-5-1.png",
    width: "661px",
    height: "881px",
  },
  {
    src: "https://c.animaapp.com/mdhv6xukEmiG5d/img/xi-landscaping-10-1.png",
    width: "661px",
    height: "881px",
  },
];

// Footer links
const footerLinks = [
  { title: "HOME", href: "/Lawn-Care#HOME" },
  { title: "SERVICES", href: "/Lawn-Care#SERVICES" },
  { title: "GALLERY", href: "/Lawn-Care-Gallery" },
  { title: "CONTACT", href: "/Lawn-Care-Contact" },
];

export const LawnCareGallery = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-ligth-gray">
      {/* Header */}
      <header className="relative w-full h-[300px] bg-[url(https://ik.imagekit.io/lantz/Sabas/Screenshot%202025-08-12%20at%202.00.34%E2%80%AFPM.png)] bg-cover bg-center">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <Link to="/Lawn-Care" className="absolute top-[46px] left-10 font-['Inter',Helvetica] font-bold text-white text-[26px] tracking-[0] leading-[normal] whitespace-nowrap">
          XI Landscaping
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex absolute top-[50px] right-10 space-x-[65px]">
          <a 
            href="/Lawn-Care#HOME" 
            className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
          >
            HOME
          </a>
          <a 
            href="/Lawn-Care#SERVICES" 
            className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
          >
            SERVICES
          </a>
          <Link 
            to="/Lawn-Care-Gallery" 
            className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
          >
            GALLERY
          </Link>
          <a 
            href="/Lawn-Care#contact-form" 
            className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
          >
            CONTACT
          </a>
        </nav>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden absolute top-[50px] right-10">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl focus:outline-none"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black bg-opacity-90 z-10">
            <div className="flex flex-col p-4 space-y-4">
              <a 
                href="/Lawn-Care#HOME" 
                className="font-['Inter',Helvetica] font-normal text-white text-[18px] tracking-[0] leading-[normal] hover:underline"
                onClick={() => setMenuOpen(false)}
              >
                HOME
              </a>
              <a 
                href="/Lawn-Care#SERVICES" 
                className="font-['Inter',Helvetica] font-normal text-white text-[18px] tracking-[0] leading-[normal] hover:underline"
                onClick={() => setMenuOpen(false)}
              >
                SERVICES
              </a>
              <Link 
                to="/Lawn-Care-Gallery" 
                className="font-['Inter',Helvetica] font-normal text-white text-[18px] tracking-[0] leading-[normal] hover:underline"
                onClick={() => setMenuOpen(false)}
              >
                GALLERY
              </Link>
              <a 
                href="/Lawn-Care#contact-form" 
                className="font-['Inter',Helvetica] font-normal text-white text-[18px] tracking-[0] leading-[normal] hover:underline"
                onClick={() => setMenuOpen(false)}
              >
                CONTACT
              </a>
            </div>
          </div>
        )}
        
        {/* Page Title */}
        <div className="absolute bottom-[60px] left-10">
          <h1 className="font-semibold text-white text-6xl md:text-7xl tracking-[0] leading-[normal]">
            GALLERY
          </h1>
        </div>
      </header>

      {/* Gallery Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-semibold text-[#202e13] text-4xl md:text-6xl">
              XI Landscaping
            </h2>
          </div>
          
          {/* Gallery Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {desktopGalleryImages.map((image, index) => (
              <div key={`gallery-${index}`} className="relative mb-4 break-inside-avoid">
                <img
                  className="w-full h-auto object-cover rounded-lg"
                  alt={`XI landscaping project ${index + 1}`}
                  src={image.src}
                  style={{
                    height: `${200 + Math.floor(Math.random() * 200)}px`
                  }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full bg-ligth-gray py-12">
        <div className="container mx-auto px-4">
        <h3 className="font-['Inter',Helvetica] font-light text-[#202e13] text-[28px] lg:text-[38px] tracking-[0] leading-[normal] mb-8">
          XI Landscaping
        </h3>
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-[40px] mb-8">
          <span className="font-['Inter',Helvetica] font-semibold text-[#202e13] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]">
            SITEMAP
          </span>

          <div className="flex flex-wrap gap-4 md:gap-[40px]">
            <Link
              to="/Lawn-Care#HOME"
              onClick={() => window.scrollTo(0, 0)}
              className="font-['Inter',Helvetica] font-normal text-[#6f6f6f] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]"
            >
              HOME
            </Link>
            <Link
              to="/Lawn-Care#SERVICES"
              onClick={() => window.scrollTo(0, 0)}
              className="font-['Inter',Helvetica] font-normal text-[#6f6f6f] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]"
            >
              SERVICES
            </Link>
            <Link
              to="/Lawn-Care-Gallery"
              onClick={() => window.scrollTo(0, 0)}
              className="font-['Inter',Helvetica] font-normal text-[#6f6f6f] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]"
            >
              GALLERY
            </Link>
            <a
              href="/Lawn-Care#contact-form"
              className="font-['Inter',Helvetica] font-normal text-[#6f6f6f] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]"
            >
              CONTACT
            </a>
          </div>
        </div>

        <Separator className="w-full mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="font-['Inter',Helvetica] font-normal text-[#6f6f6f] text-[18px] lg:text-[22px] tracking-[0] leading-[normal] mb-4 md:mb-0">
            COURTESY 2025. ALL RIGHTS RESERVED.
          </div>

          <div className="font-['Inter',Helvetica] font-normal text-[#6f6f6f] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]">
            PRIVACY POLICY | TERMS & CONDITIONS
          </div>
        </div>
        </div>
      </footer>
    </div>
  );
};