import React, { useState, useEffect } from 'react';
import {
  Camera,
  RotateCcw,
  GraduationCap,
  HeartPulse,
  Globe2,
  Users,
  Compass,
  MonitorPlay,
  Instagram,
  UserCheck,
} from 'lucide-react';
import {
  getCustomPhoto,
  compressAndStorePhoto,
  removeCustomPhoto,
} from '../utils/photoStorage';

export interface ImageSlotProps {
  slot: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  priority?: boolean;
  caption?: string;
  showSlotBadge?: boolean;
  fit?: 'cover' | 'contain';
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
  enableDirectUpload?: boolean;
}

export const ImageSlot: React.FC<ImageSlotProps> = ({
  slot,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/3]',
  priority = false,
  caption,
  showSlotBadge = false,
  fit = 'cover',
  imgClassName,
  imgStyle,
  enableDirectUpload = true,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [customSrc, setCustomSrc] = useState<string | null>(() => getCustomPhoto(slot));

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ slot: string; src: string | null }>;
      if (customEvent.detail?.slot === slot) {
        setCustomSrc(customEvent.detail.src);
        setHasError(false);
        setIsLoaded(true);
      } else if (!customEvent.detail?.slot) {
        setCustomSrc(null);
      }
    };

    window.addEventListener('hsa-photo-updated', handleUpdate);
    window.addEventListener('hsa-all-photos-reset', handleUpdate);
    return () => {
      window.removeEventListener('hsa-photo-updated', handleUpdate);
      window.removeEventListener('hsa-all-photos-reset', handleUpdate);
    };
  }, [slot]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsUploading(true);
        const dataUrl = await compressAndStorePhoto(slot, file);
        setCustomSrc(dataUrl);
        setHasError(false);
        setIsLoaded(true);
      } catch (err) {
        console.error('Failed to store photo for slot', slot, err);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    removeCustomPhoto(slot);
    setCustomSrc(null);
  };

  // Determine icon based on slot family
  const getIcon = () => {
    if (slot.startsWith('team-')) return <UserCheck className="w-7 h-7 text-amber-600/80" />;
    if (slot.startsWith('student-')) return <GraduationCap className="w-7 h-7 text-amber-600/80" />;
    if (slot.startsWith('destination-')) return <Globe2 className="w-7 h-7 text-indigo-700/80" />;
    if (slot.startsWith('healthcare-')) return <HeartPulse className="w-7 h-7 text-rose-600/80" />;
    if (slot.startsWith('journey-')) return <Compass className="w-7 h-7 text-indigo-700/80" />;
    if (slot.startsWith('live-') || slot === 'lms-dashboard') return <MonitorPlay className="w-7 h-7 text-teal-700/80" />;
    if (slot.startsWith('instagram-')) return <Instagram className="w-6 h-6 text-pink-600/80" />;
    if (slot.startsWith('partner-') || slot.startsWith('event-')) return <Users className="w-7 h-7 text-slate-700/80" />;
    return <Camera className="w-7 h-7 text-amber-600/80" />;
  };

  // Determine warm placeholder background tone
  const getBgTone = () => {
    if (slot.startsWith('destination-')) return 'from-[#122143]/10 via-[#ede8e1] to-[#e8ded2]';
    if (slot.startsWith('healthcare-')) return 'from-[#eef8f2] via-[#ede8e1] to-[#fce7e7]';
    if (slot.startsWith('team-')) return 'from-[#fef3c7]/60 via-[#f4eee6] to-[#e8ded2]';
    return 'from-[#f4eee6] via-[#ede8e1] to-[#e3d7c7]';
  };

  const defaultSrc = slot === 'hero-classroom'
    ? '/images/hero-classroom.jpg?v=batch-b1-202610'
    : slot === 'student-06' || slot === 'tenzing' || slot === 'hero-tile-2'
    ? '/images/tenzing.jpg?v=20261006'
    : `/images/${slot}.jpg`;
  const imageSrc = customSrc || defaultSrc;

  return (
    <div
      className={`relative overflow-hidden bg-[#f4eee6] group ${aspectRatio} ${className}`}
      role="img"
      aria-label={alt}
    >
      {!hasError ? (
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full transition-all duration-700 ${
            fit === 'cover' ? 'object-cover object-top sm:object-center' : 'object-contain object-center'
          } ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}${imgClassName ? ` ${imgClassName}` : ''}`}
          style={imgStyle}
        />
      ) : null}

      {/* Universal Interactive "Update Photo" Action Overlay */}
      {enableDirectUpload && (
        <div className="absolute z-30 transition-all duration-200 pointer-events-auto opacity-0 group-hover:opacity-100 focus-within:opacity-100 flex items-center gap-1.5 bottom-2 right-2">
          {customSrc && (
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-slate-950/80 hover:bg-rose-950 text-white border border-white/20 backdrop-blur-md cursor-pointer shadow-md transition-all text-[10px] flex items-center gap-1"
              title="Reset to default original photo"
            >
              <RotateCcw className="w-3 h-3 text-rose-300" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          <label
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-950/85 hover:bg-slate-950 text-white/95 hover:text-white border border-white/25 backdrop-blur-md cursor-pointer shadow-lg transition-all flex items-center gap-1.5 text-[11px] font-medium active:scale-95"
            title={`Update photo for ${alt || slot}`}
          >
            <Camera className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="hidden sm:inline text-[10px] font-semibold tracking-wide">
              {isUploading ? 'Updating...' : 'Update Photo'}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={isUploading}
              onChange={handleFileChange}
            />
          </label>
        </div>
      )}

      {/* Hero Classroom always-visible hint */}
      {slot === 'hero-classroom' && !customSrc && (
        <label
          className="absolute bottom-3 right-3 z-20 px-2.5 py-1.5 rounded-xl bg-slate-950/75 hover:bg-slate-950 text-white/90 hover:text-white border border-white/20 backdrop-blur-md cursor-pointer transition-all shadow-md opacity-70 hover:opacity-100 flex items-center gap-1.5 text-[11px] pointer-events-auto group-hover:hidden"
          title="Upload or change Batch B1 classroom photo"
        >
          <Camera className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline font-medium text-[10px]">Update Photo</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      )}

      {/* Dignified Academic Fallback when image is loading or unavailable */}
      {(!isLoaded || hasError) && (
        <div
          className={`absolute inset-0 flex flex-col justify-between p-5 bg-gradient-to-br from-[#FAF7F2] via-[#F4EFE6] to-[#EAE0D2] border border-amber-900/10 transition-opacity duration-300 select-none`}
        >
          {/* Top Bar with Subtle Academic Emblem */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-white/90 shadow-2xs border border-amber-900/10 text-amber-800">
                {getIcon()}
              </span>
              <span className="text-[11px] font-serif font-semibold tracking-wide text-stone-700">
                Himalayan Synergy Academia
              </span>
            </div>
            <span className="text-[10px] font-medium tracking-wider text-amber-900/80 bg-amber-100/60 px-2.5 py-0.5 rounded-md border border-amber-800/15">
              Siliguri Headquarters
            </span>
          </div>

          {/* Central Contextual Alt Text in Warm Editorial Serif */}
          <div className="my-auto py-3">
            <p className="font-serif-title text-sm sm:text-base font-medium text-stone-900 leading-snug line-clamp-3">
              {alt}
            </p>
            <p className="text-xs text-stone-600 mt-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Small cohorts capped at 10 · Individual mentor attention
            </p>
          </div>

          {/* Bottom Accent */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 border-t border-stone-300/60 pt-2.5">
            <span>Siliguri, West Bengal</span>
            <span className="font-mono text-[10px]">IGCC Member #143835</span>
          </div>
        </div>
      )}

      {/* Optional Persistent Caption */}
      {caption && isLoaded && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/40 to-transparent p-3.5 text-white">
          <p className="text-xs font-medium leading-snug">{caption}</p>
        </div>
      )}

      {/* Slot Debug Indicator on Hover for site administrators */}
      {showSlotBadge && isLoaded && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/85 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded shadow-sm">
          {slot}.jpg
        </div>
      )}
    </div>
  );
};
