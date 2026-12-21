import React, { useState, useEffect } from 'react';
import {
  X,
  Camera,
  RotateCcw,
  Check,
  Search,
  Sparkles,
  Upload,
  AlertCircle,
  Plus,
  Filter,
} from 'lucide-react';
import {
  getAllPhotoSlots,
  PhotoSlotItem,
  getCustomPhoto,
  compressAndStorePhoto,
  removeCustomPhoto,
  resetAllCustomPhotos,
  addCustomPhotoSlot,
} from '../utils/photoStorage';

interface PhotoManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSlot?: string;
  initialPage?: string;
}

export const PhotoManagerModal: React.FC<PhotoManagerModalProps> = ({
  isOpen,
  onClose,
  initialSlot,
  initialPage,
}) => {
  const [selectedPageFilter, setSelectedPageFilter] = useState<string>('All Pages');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [photosState, setPhotosState] = useState<Record<string, string | null>>({});
  const [allSlots, setAllSlots] = useState<PhotoSlotItem[]>([]);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Add custom slot modal state
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const [newSlotPage, setNewSlotPage] = useState('Home Page');
  const [newSlotName, setNewSlotName] = useState('');
  const [newSlotDesc, setNewSlotDesc] = useState('');
  const [newSlotFile, setNewSlotFile] = useState<File | null>(null);

  // Sync current custom photos from localStorage
  const refreshPhotos = () => {
    const slots = getAllPhotoSlots();
    setAllSlots(slots);
    const state: Record<string, string | null> = {};
    slots.forEach((item) => {
      state[item.slot] = getCustomPhoto(item.slot);
    });
    setPhotosState(state);
  };

  useEffect(() => {
    if (isOpen) {
      refreshPhotos();
      if (initialPage) {
        setSelectedPageFilter(initialPage);
      }
      if (initialSlot) {
        const found = getAllPhotoSlots().find((p) => p.slot === initialSlot);
        if (found) {
          setSelectedPageFilter(found.page);
          setSearchQuery(found.name);
        }
      }
    }
  }, [isOpen, initialSlot, initialPage]);

  useEffect(() => {
    const handleUpdated = () => refreshPhotos();
    window.addEventListener('hsa-photo-updated', handleUpdated);
    window.addEventListener('hsa-all-photos-reset', handleUpdated);
    return () => {
      window.removeEventListener('hsa-photo-updated', handleUpdated);
      window.removeEventListener('hsa-all-photos-reset', handleUpdated);
    };
  }, []);

  if (!isOpen) return null;

  const pageList = [
    'All Pages',
    'Home Page',
    'Germany Ausbildung',
    'Studienkolleg',
    'Healthcare Professionals',
    'Japan SSW',
    'Hebrew Classes',
    'Live Classes',
    'Institutional Partners',
    'About HSA',
    'Admissions',
    'Physical Centres',
    'Guides & Blog',
  ];

  const filteredSlots = allSlots.filter((item) => {
    const matchesPage =
      selectedPageFilter === 'All Pages' || item.page === selectedPageFilter;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.page.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.slot.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPage && matchesSearch;
  });

  const handleFileUpload = async (slot: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      setErrorMessage('File size is larger than 25MB. Please choose a smaller image.');
      return;
    }

    try {
      setUploadingSlot(slot);
      setErrorMessage(null);
      await compressAndStorePhoto(slot, file);
      refreshPhotos();
      const targetName = allSlots.find((p) => p.slot === slot)?.name || slot;
      setSuccessMessage(`Photo updated for "${targetName}"!`);
      setTimeout(() => setSuccessMessage(null), 3500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update photo';
      setErrorMessage(msg);
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleResetSlot = (slot: string) => {
    removeCustomPhoto(slot);
    refreshPhotos();
    setSuccessMessage('Reset to default official photo.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all custom uploaded photos across all pages back to default?')) {
      resetAllCustomPhotos();
      refreshPhotos();
      setSuccessMessage('All website photos restored to original defaults.');
      setTimeout(() => setSuccessMessage(null), 3500);
    }
  };

  const handleCreateNewSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlotName.trim()) {
      setErrorMessage('Please provide a name for the new photo.');
      return;
    }

    const slotKey = `custom-${Date.now()}-${newSlotName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    const newSlotItem: PhotoSlotItem = {
      id: slotKey,
      slot: slotKey,
      name: newSlotName.trim(),
      category: 'Hero & Classroom',
      page: newSlotPage,
      description: newSlotDesc.trim() || `Custom photo for ${newSlotPage}`,
      defaultSrc: '/images/hero-classroom.jpg',
      isCustomCreated: true,
    };

    try {
      addCustomPhotoSlot(newSlotItem);
      if (newSlotFile) {
        await compressAndStorePhoto(slotKey, newSlotFile);
      }
      refreshPhotos();
      setShowAddSlotModal(false);
      setNewSlotName('');
      setNewSlotDesc('');
      setNewSlotFile(null);
      setSelectedPageFilter(newSlotPage);
      setSuccessMessage(`New photo added to ${newSlotPage}!`);
      setTimeout(() => setSuccessMessage(null), 3500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to add image';
      setErrorMessage(msg);
    }
  };

  const totalCustom = Object.values(photosState).filter(Boolean).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-manager-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-900 text-white flex items-center justify-center shadow-md">
              <Camera className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 id="photo-manager-title" className="text-base sm:text-lg font-serif font-bold text-slate-900">
                Update &amp; Add Photos Across All Pages
              </h2>
              <p className="text-xs text-slate-500">
                Customise classroom documentary photos, faculty portraits, and program imagery live across all 12 pages
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddSlotModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-2xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Image</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close photo manager"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notification Banners */}
        {successMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Filter Bar & Search */}
        <div className="px-5 sm:px-8 py-3.5 border-b border-slate-100 bg-white space-y-3">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search slot, page, or person (e.g. Tenzing, Healthcare, Siliguri)..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Actions & counter badge */}
            <div className="flex items-center gap-3 text-xs justify-between sm:justify-end">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500">Active custom photos:</span>
                <span className="font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                  {totalCustom}
                </span>
                {totalCustom > 0 && (
                  <button
                    onClick={handleResetAll}
                    className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline underline-offset-2 ml-1 cursor-pointer"
                  >
                    Reset all
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowAddSlotModal(true)}
                className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Page Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            <div className="flex items-center gap-1 text-slate-400 mr-1 text-[11px] font-semibold uppercase tracking-wider shrink-0">
              <Filter className="w-3 h-3" />
              <span>Page:</span>
            </div>
            {pageList.map((pg) => (
              <button
                key={pg}
                onClick={() => setSelectedPageFilter(pg)}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedPageFilter === pg
                    ? 'bg-blue-900 text-white shadow-2xs font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {pg}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Slots Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 sm:px-8 divide-y divide-slate-100 max-h-[58vh]">
          {filteredSlots.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              No matching photo slots found for &ldquo;{selectedPageFilter}&rdquo;. Try another filter or search keyword.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSlots.map((item) => {
                const customUrl = photosState[item.slot];
                const activeSrc = customUrl || item.defaultSrc;
                const isCustom = Boolean(customUrl);
                const isUploading = uploadingSlot === item.slot;

                return (
                  <div
                    key={item.slot}
                    className="p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition-all flex gap-3.5 shadow-2xs group"
                  >
                    {/* Thumbnail Preview */}
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      <img
                        src={activeSrc}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      {isCustom && (
                        <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-md bg-emerald-600/90 text-white text-[9px] font-bold shadow-xs">
                          Custom
                        </div>
                      )}
                      {isUploading && (
                        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-2xs flex items-center justify-center text-white text-xs">
                          <span className="animate-spin text-amber-400">●</span>
                        </div>
                      )}
                    </div>

                    {/* Details and Actions */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <h4 className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                            {item.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-blue-700 font-medium mt-0.5">
                          <span className="bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200/50">
                            {item.page}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                          {item.description}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-2 flex items-center gap-2">
                        {/* Upload Button */}
                        <label
                          className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-98 transition-all"
                          title={`Upload new photo for ${item.name}`}
                        >
                          <Upload className="w-3.5 h-3.5 text-amber-300" />
                          <span>Update Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={isUploading}
                            onChange={(e) => handleFileUpload(item.slot, e)}
                          />
                        </label>

                        {/* Reset button if custom photo is active */}
                        {isCustom && (
                          <button
                            onClick={() => handleResetSlot(item.slot)}
                            className="p-1.5 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 text-[11px] font-medium transition-all flex items-center gap-1 cursor-pointer"
                            title="Reset to default official photo"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Reset</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-5 sm:px-8 py-3 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Changes persist immediately across all pages without reloading</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-950 text-white font-medium text-xs shadow-2xs transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>

      {/* Mini Modal: Add Custom Slot to Any Page */}
      {showAddSlotModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif font-bold text-slate-900">
                Add Image to Page
              </h3>
              <button
                onClick={() => setShowAddSlotModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewSlot} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Target Page
                </label>
                <select
                  value={newSlotPage}
                  onChange={(e) => setNewSlotPage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {pageList.filter((p) => p !== 'All Pages').map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Image Title / Section Name
                </label>
                <input
                  type="text"
                  required
                  value={newSlotName}
                  onChange={(e) => setNewSlotName(e.target.value)}
                  placeholder="e.g. Siliguri Language Lab Garden, Admissions Desk..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={newSlotDesc}
                  onChange={(e) => setNewSlotDesc(e.target.value)}
                  placeholder="e.g. Photo of student orientation or classroom lab"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Upload Photo File (JPG, PNG, WebP)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setNewSlotFile(e.target.files?.[0] || null)}
                  className="w-full px-2 py-1.5 rounded-xl border border-slate-200 bg-slate-50 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-900 file:text-white hover:file:bg-blue-950 cursor-pointer"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddSlotModal(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-semibold shadow-2xs"
                >
                  Add Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
