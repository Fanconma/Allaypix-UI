import React from 'react';
import { motion } from 'motion/react';
import type { ComponentCategory } from '../utils/componentCatalog';

export function VoxelLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <motion.svg
      whileHover={{ rotate: -4, scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle Allay wing pixel accents */}
      <rect x="1" y="10" width="3" height="5" rx="0.5" fill="#7DD3FC" opacity="0.85" />
      <rect x="28" y="10" width="3" height="5" rx="0.5" fill="#38BDF8" opacity="0.85" />
      {/* Top face */}
      <path d="M16 3L28 9.5L16 16L4 9.5L16 3Z" fill="#7DD3FC" />
      {/* Left face */}
      <path d="M4 9.5L16 16V29L4 22.5V9.5Z" fill="#2563EB" />
      {/* Right face */}
      <path d="M28 9.5L16 16V29L28 22.5V9.5Z" fill="#172E7A" />
      {/* Subtle pixel highlight notch on top */}
      <rect x="13" y="7" width="3" height="3" fill="#F0F9FF" opacity="0.95" />
      <rect x="16" y="10" width="3" height="3" fill="#BAE6FD" opacity="0.9" />
    </motion.svg>
  );
}

export function HeroVoxelCluster() {
  return (
    <svg
      viewBox="0 0 232 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-52 h-28 md:w-60 md:h-32 shrink-0 select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Subtle floating pixel sparkles */}
      <motion.rect
        x="10"
        y="18"
        width="4"
        height="4"
        fill="#FFFFFF"
        opacity="0.7"
        animate={{ y: [18, 12, 18], opacity: [0.4, 0.85, 0.4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="198"
        y="16"
        width="5"
        height="5"
        fill="#FEF08A"
        animate={{ y: [16, 10, 16], opacity: [0.5, 0.95, 0.5] }}
        transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
      <motion.rect
        x="130"
        y="2"
        width="4"
        height="4"
        fill="#DBEAFE"
        animate={{ y: [2, -3, 2], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
      />

      {/* Back grass-emerald block */}
      <motion.g
        transform="translate(18, 28)"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M32 0L64 16L32 32L0 16L32 0Z" fill="#4ADE80" />
        {/* Grass pixel patches */}
        <rect x="24" y="10" width="5" height="3" fill="#86EFAC" opacity="0.8" />
        <rect x="34" y="15" width="4" height="3" fill="#22C55E" opacity="0.7" />
        <path d="M0 16L32 32V66L0 50V16Z" fill="#78350F" />
        <path d="M0 16L32 32V42L0 26V16Z" fill="#22C55E" />
        <rect x="6" y="29" width="6" height="4" fill="#22C55E" />
        <rect x="18" y="35" width="5" height="4" fill="#22C55E" />
        <path d="M64 16L32 32V66L64 50V16Z" fill="#451A03" />
        <path d="M64 16L32 32V42L64 26V16Z" fill="#16A34A" />
        <rect x="40" y="34" width="6" height="4" fill="#16A34A" />
      </motion.g>

      {/* Center cobalt UI / crafting block */}
      <motion.g
        transform="translate(82, 14)"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
      >
        <path d="M36 0L72 18L36 36L0 18L36 0Z" fill="#93C5FD" />
        <rect x="28" y="12" width="6" height="4" fill="#EFF6FF" opacity="0.75" />
        <rect x="38" y="17" width="6" height="4" fill="#BFDBFE" opacity="0.75" />
        <path d="M0 18L36 36V76L0 58V18Z" fill="#2563EB" />
        <path d="M72 18L36 36V76L72 58V18Z" fill="#1D4ED8" />
        {/* Pixel window / UI glyph details */}
        <rect x="10" y="34" width="6" height="6" fill="#DBEAFE" />
        <rect x="18" y="38" width="6" height="6" fill="#DBEAFE" />
        <rect x="10" y="44" width="14" height="4" fill="#60A5FA" />
        <rect x="46" y="38" width="8" height="8" fill="#FDE047" />
        <rect x="56" y="34" width="5" height="5" fill="#93C5FD" />
      </motion.g>

      {/* Front diamond cyan mini block */}
      <motion.g
        transform="translate(154, 48)"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      >
        <path d="M24 0L48 12L24 24L0 12L24 0Z" fill="#67E8F9" />
        <path d="M0 12L24 24V50L0 38V12Z" fill="#06B6D4" />
        <path d="M48 12L24 24V50L48 38V12Z" fill="#0E7490" />
        <rect x="8" y="23" width="4" height="4" fill="#ECFEFF" />
        <rect x="14" y="28" width="4" height="4" fill="#A5F3FC" />
      </motion.g>
    </svg>
  );
}

export function CategoryVoxelGraphic({ category }: { category: Exclude<ComponentCategory, 'all'> }) {
  switch (category) {
    case 'buttons':
      return (
        <svg viewBox="0 0 88 56" className="w-20 h-14" fill="none" aria-hidden="true">
          <rect x="8" y="14" width="72" height="26" rx="5" fill="#9F1239" />
          <rect x="8" y="10" width="72" height="26" rx="5" fill="#E11D48" />
          <rect x="10" y="11" width="68" height="2" fill="#FDA4AF" opacity="0.6" />
          <rect x="20" y="20" width="28" height="6" rx="1.5" fill="#FFE4E6" />
          <rect x="54" y="18" width="12" height="10" rx="1.5" fill="#FECDD3" />
        </svg>
      );
    case 'inputs':
      return (
        <svg viewBox="0 0 88 56" className="w-20 h-14" fill="none" aria-hidden="true">
          <rect x="6" y="12" width="76" height="22" rx="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
          <rect x="14" y="20" width="32" height="6" rx="1.5" fill="#F59E0B" />
          <rect x="50" y="18" width="2.5" height="10" fill="#B45309" />
          <rect x="52" y="38" width="28" height="12" rx="3" fill="#B45309" />
          <rect x="65" y="36" width="14" height="12" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        </svg>
      );
    case 'navigation':
      return (
        <svg viewBox="0 0 88 56" className="w-20 h-14" fill="none" aria-hidden="true">
          <rect x="6" y="16" width="76" height="24" rx="4" fill="#166534" />
          <rect x="6" y="13" width="76" height="24" rx="4" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
          <rect x="12" y="18" width="18" height="14" rx="2" fill="#22C55E" />
          <rect x="35" y="18" width="18" height="14" rx="2" fill="#DCFCE7" />
          <rect x="58" y="18" width="18" height="14" rx="2" fill="#DCFCE7" />
        </svg>
      );
    case 'feedback':
      return (
        <svg viewBox="0 0 88 56" className="w-20 h-14" fill="none" aria-hidden="true">
          <rect x="10" y="8" width="68" height="40" rx="5" fill="#0369A1" />
          <rect x="10" y="5" width="68" height="40" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="18" y="13" width="12" height="12" rx="2" fill="#38BDF8" />
          <rect x="35" y="14" width="34" height="5" rx="1.5" fill="#0F172A" opacity="0.8" />
          <rect x="35" y="23" width="24" height="4" rx="1.5" fill="#64748B" opacity="0.6" />
          <rect x="18" y="33" width="52" height="5" rx="1.5" fill="#BAE6FD" />
          <rect x="18" y="33" width="34" height="5" rx="1.5" fill="#0284C7" />
        </svg>
      );
    case 'data':
      return (
        <svg viewBox="0 0 88 56" className="w-20 h-14" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="72" height="40" rx="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <rect x="8" y="8" width="72" height="11" rx="3" fill="#DBEAFE" />
          <rect x="15" y="25" width="24" height="5" rx="1.5" fill="#1E293B" opacity="0.7" />
          <rect x="54" y="25" width="18" height="5" rx="1.5" fill="#2563EB" />
          <rect x="15" y="36" width="28" height="5" rx="1.5" fill="#1E293B" opacity="0.5" />
          <rect x="54" y="36" width="18" height="5" rx="1.5" fill="#16A34A" />
        </svg>
      );
    case 'layout':
    default:
      return (
        <svg viewBox="0 0 88 56" className="w-20 h-14" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="32" height="36" rx="4" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <rect x="46" y="10" width="32" height="16" rx="3" fill="#99F6E4" stroke="#0D9488" strokeWidth="2" />
          <rect x="46" y="30" width="32" height="16" rx="3" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <rect x="16" y="17" width="20" height="6" rx="1.5" fill="#14B8A6" />
          <rect x="16" y="27" width="14" height="4" rx="1.5" fill="#94A3B8" />
        </svg>
      );
  }
}
