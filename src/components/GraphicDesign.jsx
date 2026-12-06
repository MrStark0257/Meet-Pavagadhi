import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { playClickSFX, playHoverSFX, playOpenHUDSFX } from '../utils/sfx';

import dentalCareImg from '../assets/graphics/dental-care-social.jpg';
import pizzaHutImg from '../assets/graphics/pizza-hut-banner.jpg';
import hocusPocusImg from '../assets/graphics/hocus-pocus-halloween.jpg';
import lakmeImg from '../assets/graphics/lakme-party-campaign.jpg';
import ajioImg from '../assets/graphics/ajio-big-bold-sale.jpg';
import uniqueWorldImg from '../assets/graphics/uniqueworld-hiring-post.jpg';
import fitnessClubImg from '../assets/graphics/fitness-club-flyer.jpg';
import tropicalSummerImg from '../assets/graphics/tropical-summer-poster.jpg';
import kiyaHolidaysImg from '../assets/graphics/kiya-holidays-travel.jpg';
import fabindiaImg from '../assets/graphics/fabindia-rajwada-campaign.jpg';
import learnEnglishImg from '../assets/graphics/learn-english-illustration.jpg';
import teamworkImg from '../assets/graphics/teamwork-studio-illustration.jpg';

/**
 * =======================================================================
 * STARK VISUAL STUDIO // GRAPHIC DESIGN & BRAND CAMPAIGN ARCHIVE
 * -----------------------------------------------------------------------
 * Curated collection of social creatives, commercial flyers, brand
 * campaigns, and custom illustrations created by Meet Pavagadhi.
 * Ordered cleanly to balance the 3-column masonry exhibition grid.
 * =======================================================================
 */
const graphicWorks = [
  {
    id: 'lakme-party-campaign',
    title: 'Lakmé — Cushion Matte Campaign',
    brand: 'Lakmé Cosmetics',
    category: 'Brand Campaigns',
    format: 'Social Media Ad • 1:1',
    dimensions: '1024 × 1024 px',
    tools: ['Adobe Photoshop', 'Beauty Retouching', 'Typography'],
    palette: ['#FF9EBE', '#B31B34', '#161616', '#FFFFFF'],
    description: 'High-impact beauty campaign square visual pairing editorial skin retouching, isolated lipstick product compositing, modern geometric wordmark, and a punchy 50% OFF promotional seal.',
    image: lakmeImg
  },
  {
    id: 'hocus-pocus-halloween',
    title: 'Hocus Pocus — Halloween Party',
    brand: 'Red Square Events',
    category: 'Posters & Flyers',
    format: 'Event Poster • A-Series',
    dimensions: '724 × 1024 px',
    tools: ['Adobe Illustrator', 'Vector Art', 'Display Type'],
    palette: ['#F9B233', '#0F1B24', '#D97706', '#FFF8E7'],
    description: 'Thematic nightlife event flyer crafted with layered dark twilight hills, glowing amber full moon focal point, custom silhouettes (witch, bats, pumpkins), and structured drink specials typography.',
    image: hocusPocusImg
  },
  {
    id: 'pizza-hut-banner',
    title: 'Pizza Hut — 50% Off Deal Banner',
    brand: 'Pizza Hut',
    category: 'Brand Campaigns',
    format: 'Wide Web Banner • ~2.7:1',
    dimensions: '1024 × 379 px',
    tools: ['Adobe Photoshop', 'Food Compositing', 'Ad Banner'],
    palette: ['#E82315', '#141414', '#D9A76A', '#FFFFFF'],
    description: 'Dark textured chalkboard promotional banner spotlighting a crisp wood-fired pizza product render, bold stacked display typography, hand-drawn delivery callout, and high-contrast 50% OFF speech badge.',
    image: pizzaHutImg
  },
  {
    id: 'fabindia-rajwada-campaign',
    title: 'Rajwada by Fabindia (#YoungRoyals)',
    brand: 'Fabindia',
    category: 'Brand Campaigns',
    format: 'Editorial Lookbook • Portrait',
    dimensions: '791 × 1024 px',
    tools: ['Adobe Photoshop', 'Color Grading', 'Brand Layout'],
    palette: ['#5D161D', '#D98E73', '#F5EFE6', '#2B1517'],
    description: 'Festive ethnic fashion print and social creative built around a royal maroon frame, warm jewelry tones, custom Rajwada calligraphic pairing, and clean retail footer hierarchy.',
    image: fabindiaImg
  },
  {
    id: 'fitness-club-flyer',
    title: 'Fitness Club — Shape Your Body',
    brand: 'Fitness Club',
    category: 'Posters & Flyers',
    format: 'Commercial Flyer • A-Series',
    dimensions: '724 × 1024 px',
    tools: ['Adobe Photoshop', 'Print Layout', 'Photo Manipulation'],
    palette: ['#2F3F38', '#449E48', '#F2B91E', '#FFFFFF'],
    description: 'Energetic gym acquisition flyer utilizing angled diagonal color blocking, subtle background athlete double-exposure, clear checklist of training services, and a bold 20% OFF membership badge.',
    image: fitnessClubImg
  },
  {
    id: 'uniqueworld-hiring-post',
    title: 'Unique World — Senior Accountant Hiring',
    brand: 'Unique World Jobs',
    category: 'Social Creatives',
    format: 'Recruitment Post • 1:1',
    dimensions: '1024 × 1024 px',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Corporate Ad'],
    palette: ['#3AE3DC', '#0F172A', '#FACC15', '#EA580C'],
    description: 'High-visibility recruitment post on a bright aqua canvas combining a search-bar role callout, 3D finance and calculator vector composition, CV contact bar, and social brand icons.',
    image: uniqueWorldImg
  },
  {
    id: 'learn-english-illustration',
    title: 'Learn English — Classroom Scene',
    brand: 'Educational Visual Series',
    category: 'Illustrations',
    format: 'Widescreen Art • 16:9',
    dimensions: '1024 × 576 px',
    tools: ['Adobe Illustrator', 'Character Design', 'Environment Art'],
    palette: ['#214933', '#F3D9B1', '#E24A3F', '#2C5C9A'],
    description: 'Custom-illustrated widescreen classroom scene featuring stylized student and mentor characters before a detailed chalkboard typography composition, framed motivational posters, and desk props.',
    image: learnEnglishImg
  },
  {
    id: 'dental-care-social',
    title: 'Smile — Dental Care Campaign',
    brand: 'Dental Care Clinic',
    category: 'Social Creatives',
    format: 'Healthcare Post • 1:1',
    dimensions: '1024 × 1024 px',
    tools: ['Adobe Illustrator', 'Vector Mascot', 'Social UI'],
    palette: ['#0B96C2', '#F7F1F0', '#FFFFFF', '#0D5E7A'],
    description: 'Friendly clinic awareness creative featuring a custom cute tooth character mascot, organic asymmetric wave backdrop, flowing script-and-sans headline lockup, and clean appointment CTA.',
    image: dentalCareImg
  },
  {
    id: 'kiya-holidays-travel',
    title: "Kiya Holidays — Let's Travel Offer",
    brand: 'Kiya Holidays',
    category: 'Posters & Flyers',
    format: 'Travel Brochure • A-Series',
    dimensions: '724 × 1024 px',
    tools: ['Adobe Photoshop', 'Clipping Masks', 'Print Design'],
    palette: ['#0E2447', '#FBBF24', '#06B6D4', '#FFFFFF'],
    description: 'Multi-destination travel promotional flyer blending circular beach destination masks, dashed flight trajectory motif, 50% OFF seasonal pin, and three structured $999 tour pricing columns.',
    image: kiyaHolidaysImg
  },
  {
    id: 'ajio-big-bold-sale',
    title: 'AJIO — Big Bold Sale Campaign',
    brand: 'AJIO Fashion',
    category: 'Brand Campaigns',
    format: 'E-Commerce Banner • ~1.4:1',
    dimensions: '1024 × 723 px',
    tools: ['Adobe Photoshop', 'Fashion Campaign', 'Typography'],
    palette: ['#070707', '#F7C927', '#6E1D34', '#2C587C'],
    description: 'Slanted split-screen fashion sale banner contrasting high-key apparel photography against pure black negative space, oversized translucent NOW LIVE typography, and stacked sale lockup.',
    image: ajioImg
  },
  {
    id: 'teamwork-studio-illustration',
    title: 'Teamwork Turns Ideas Into Reality',
    brand: 'Creative Studio Series',
    category: 'Illustrations',
    format: 'Editorial Illustration • 3:2',
    dimensions: '1024 × 682 px',
    tools: ['Adobe Illustrator', 'Scene Composition', 'Lighting'],
    palette: ['#20262E', '#F5B82E', '#3366A3', '#E8DAC6'],
    description: 'Illustrated creative agency lineup set in a sunlit modern office with bold accent-wall motivational lettering, indoor greenery, framed wall art, and collaborative desk details.',
    image: teamworkImg
  },
  {
    id: 'tropical-summer-poster',
    title: 'Tropical Summer — DJ Event Poster',
    brand: 'Diamond Club',
    category: 'Posters & Flyers',
    format: 'Music Event Poster • A-Series',
    dimensions: '724 × 1024 px',
    tools: ['Adobe Illustrator', 'Gradients', 'Event Branding'],
    palette: ['#F59E0B', '#EA580C', '#1D6B87', '#1C140D'],
    description: 'Atmospheric club event poster built with a warm sunset sky gradient, sunburst rays, layered palm and bird silhouettes, oversized SUMMER typography, and clean DJ lineup hierarchy.',
    image: tropicalSummerImg
  }
];

const GraphicDesign = () => {
  const categories = ['All Works', ...new Set(graphicWorks.map((item) => item.category))];
  const [activeCategory, setActiveCategory] = useState('All Works');
  const [selectedArt, setSelectedArt] = useState(null);

  const filteredGraphics = activeCategory === 'All Works'
    ? graphicWorks
    : graphicWorks.filter((item) => item.category === activeCategory);

  const selectedIndex = selectedArt
    ? filteredGraphics.findIndex((item) => item.id === selectedArt.id)
    : -1;

  const handleOpenLightbox = (item) => {
    playOpenHUDSFX();
    setSelectedArt(item);
  };

  const handleCloseLightbox = useCallback(() => {
    playClickSFX();
    setSelectedArt(null);
  }, []);

  const handleNavigate = useCallback((direction) => {
    if (!selectedArt || filteredGraphics.length <= 1) return;
    playClickSFX();
    const currentIdx = filteredGraphics.findIndex((item) => item.id === selectedArt.id);
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + direction + filteredGraphics.length) % filteredGraphics.length;
    setSelectedArt(filteredGraphics[nextIdx]);
  }, [selectedArt, filteredGraphics]);

  // Body scroll lock & keyboard navigation (Esc / Left / Right)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedArt) return;
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowRight') handleNavigate(1);
      if (e.key === 'ArrowLeft') handleNavigate(-1);
    };

    if (selectedArt) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArt, handleCloseLightbox, handleNavigate]);

  // Adapt layout smoothly for All Works (3-col masonry) vs smaller filtered sets
  const isMasonry = filteredGraphics.length >= 4;
  const getLayoutClassName = () => {
    if (filteredGraphics.length >= 6) {
      return 'columns-1 sm:columns-2 lg:columns-3 gap-6';
    }
    if (filteredGraphics.length === 4) {
      return 'columns-1 sm:columns-2 gap-6';
    }
    return 'grid grid-cols-1 md:grid-cols-2 gap-6 items-start';
  };

  return (
    <section
      id="graphics"
      className="bg-[#030712] w-full relative overflow-hidden py-28 px-4 sm:px-6 md:px-12 select-none border-t border-white/5"
    >
      {/* Subtle Background Blueprint Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0, 240, 255, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 240, 255, 0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* Ambient Visual Studio Glows */}
      <div className="absolute top-20 right-1/4 w-[520px] h-[520px] bg-cyan-500/10 rounded-full blur-[190px] pointer-events-none z-0" />
      <div className="absolute bottom-20 left-1/4 w-[520px] h-[520px] bg-blue-600/12 rounded-full blur-[190px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-blue-500/20">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/40 backdrop-blur-md border border-cyan-400/40 text-xs font-mono uppercase tracking-widest text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00F0FF] animate-pulse"></span>
              <span>PROTOCOL 04 | STARK VISUAL DESIGN STUDIO</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              GRAPHIC DESIGN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 drop-shadow-[0_0_30px_rgba(0,240,255,0.45)]">
                CAMPAIGNS &amp; ARTWORK.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 text-xs font-mono text-white/60">
            <div className="px-4 py-2 rounded-xl bg-[#080f20]/80 border border-blue-500/30 flex items-center gap-2">
              <span className="text-cyan-400 font-bold">{graphicWorks.length}</span>
              <span>CURATED CREATIVES</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#080f20]/80 border border-cyan-400/30 flex items-center gap-2 text-cyan-300 font-bold">
              <span>PHOTOSHOP &bull; ILLUSTRATOR</span>
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((category) => {
            const count = category === 'All Works'
              ? graphicWorks.length
              : graphicWorks.filter((item) => item.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => {
                  playClickSFX();
                  setActiveCategory(category);
                }}
                onMouseEnter={playHoverSFX}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all duration-300 flex items-center gap-2 border ${
                  isActive
                    ? 'text-white border-cyan-400 bg-gradient-to-r from-blue-600/90 via-cyan-500/90 to-blue-700/90 shadow-[0_0_20px_rgba(0,240,255,0.4)] font-bold scale-[1.02]'
                    : 'text-white/70 border-white/10 bg-[#060c18]/80 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  isActive ? 'bg-black/40 text-cyan-200' : 'bg-white/10 text-white/50'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Adaptive Zero-Crop Masonry Exhibition Grid */}
        <div className={getLayoutClassName()}>
          {filteredGraphics.map((art, index) => (
            <motion.div
              key={`${activeCategory}-${art.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
              onClick={() => handleOpenLightbox(art)}
              onMouseEnter={playHoverSFX}
              className={`break-inside-avoid ${isMasonry ? 'mb-6' : ''} group relative rounded-2xl bg-[#070e1c]/95 border border-blue-500/25 hover:border-cyan-400/80 overflow-hidden transition-all duration-500 hover:shadow-[0_15px_45px_rgba(0,240,255,0.18)] cursor-pointer flex flex-col`}
            >
              {/* Full-Bleed Uncropped Artwork Canvas */}
              <div className="relative w-full bg-[#040811] overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />

                {/* Subtle Hover Inspect Overlay (Does not obstruct image at rest) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="px-4 py-2 rounded-xl bg-black/80 border border-cyan-400/70 backdrop-blur-md text-xs font-mono font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.35)] transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                    <span>INSPECT ARTWORK</span>
                  </div>
                </div>
              </div>

              {/* Clean Stark HUD Caption Bar Below Image */}
              <div className="p-4 sm:p-5 bg-[#070e1c] border-t border-white/10 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest">
                  <span className="text-cyan-400 font-bold truncate">// {art.category}</span>
                  <span className="text-white/40 shrink-0">{art.format}</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug truncate">
                      {art.title}
                    </h3>
                    <p className="text-xs text-white/50 font-mono truncate mt-0.5">
                      {art.brand}
                    </p>
                  </div>

                  {/* Color Palette Swatch Dots */}
                  <div className="flex items-center -space-x-1 pt-1 shrink-0" title="Color Palette">
                    {art.palette.map((hex, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-3.5 rounded-full border border-white/25 shadow-sm"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Studio Note */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40 uppercase tracking-widest">
          <p>// VISUAL SUITE &bull; SOCIAL ADS, POSTERS, BRANDING &amp; VECTOR ART</p>
          <a
            href="#contact"
            className="text-cyan-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>COMMISSION BRAND CREATIVE</span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* =======================================================================
          STARK HUD // FULL-RESOLUTION ARTWORK LIGHTBOX INSPECTOR
         ======================================================================= */}
      {selectedArt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <div
            onClick={handleCloseLightbox}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl transition-opacity"
          />

          {/* Lightbox Dialog */}
          <div className="relative w-full max-w-6xl rounded-3xl bg-[#060b17] border border-cyan-400/50 shadow-[0_0_80px_rgba(0,240,255,0.25)] overflow-hidden z-10 my-auto flex flex-col max-h-[92vh]">

            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 bg-[#0a1426] border-b border-cyan-400/30 flex items-center justify-between gap-4 z-20 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00F0FF] animate-pulse shrink-0"></span>
                <span className="text-xs font-mono font-bold text-white/90 uppercase tracking-widest truncate">
                  VISUAL INSPECTOR <span className="text-cyan-400">//</span> {selectedArt.title}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-cyan-300">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredGraphics.length).padStart(2, '0')}
                </span>
                <button
                  onClick={handleCloseLightbox}
                  className="w-8 h-8 rounded-xl bg-white/5 hover:bg-red-500/20 text-white/70 hover:text-red-400 transition-all border border-white/10 flex items-center justify-center text-xs font-mono"
                  aria-label="Close Artwork Inspector"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Lightbox Content Area */}
            <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12 flex-1">

              {/* Left Showcase Stage (Uncropped Full Artwork) */}
              <div className="lg:col-span-8 bg-[#03060d] p-4 sm:p-8 flex items-center justify-center relative min-h-[320px] sm:min-h-[480px]">
                {/* Prev Button */}
                {filteredGraphics.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNavigate(-1);
                    }}
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-cyan-500/25 border border-white/15 hover:border-cyan-400 text-white flex items-center justify-center transition-all z-20 shadow-xl"
                    aria-label="Previous Artwork"
                  >
                    ←
                  </button>
                )}

                <img
                  src={selectedArt.image}
                  alt={selectedArt.title}
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] border border-white/10"
                />

                {/* Next Button */}
                {filteredGraphics.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNavigate(1);
                    }}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-cyan-500/25 border border-white/15 hover:border-cyan-400 text-white flex items-center justify-center transition-all z-20 shadow-xl"
                    aria-label="Next Artwork"
                  >
                    →
                  </button>
                )}
              </div>

              {/* Right Specifications Sidebar */}
              <div className="lg:col-span-4 p-6 sm:p-7 bg-[#070e1c] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/40 text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest">
                      {selectedArt.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                      {selectedArt.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400/80 uppercase tracking-wider">
                      CLIENT / THEME: {selectedArt.brand}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                      // DESIGN DIRECTION
                    </div>
                    <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                      {selectedArt.description}
                    </p>
                  </div>

                  {/* Specs Block */}
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="text-[10px] text-white/40 block uppercase">Format</span>
                      <span className="text-white/90 font-semibold mt-0.5 block">{selectedArt.format}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="text-[10px] text-white/40 block uppercase">Resolution</span>
                      <span className="text-cyan-300 font-semibold mt-0.5 block">{selectedArt.dimensions}</span>
                    </div>
                  </div>

                  {/* Color Palette */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                      // COLOR PALETTE
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedArt.palette.map((hex, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/80"
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-sm border border-white/20"
                            style={{ backgroundColor: hex }}
                          />
                          <span>{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Software Tools */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                      // TOOLS &amp; DISCIPLINE
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedArt.tools.map((tool, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-500/30 text-[11px] font-mono text-cyan-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-wider">
                  <span>← → BROWSE &bull; ESC CLOSE</span>
                  <a
                    href="#contact"
                    onClick={handleCloseLightbox}
                    className="text-cyan-400 hover:text-white font-bold transition-colors"
                  >
                    HIRE FOR DESIGN ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GraphicDesign;
