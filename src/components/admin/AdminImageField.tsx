"use client";

import React, { useState } from "react";
import { Upload, Image as ImageIcon, RefreshCw, Check, X } from "lucide-react";

interface MediaAsset {
  name: string;
  url: string;
  source: "uploaded" | "library";
}

interface AdminImageFieldProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  placeholder?: string;
}

export default function AdminImageField({
  label,
  value,
  onChange,
  placeholder = "/images/townhall-aland.jpg",
}: AdminImageFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [galleryAssets, setGalleryAssets] = useState<MediaAsset[]>([]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success && data.url) {
        onChange(data.url);
      } else {
        setUploadError(data.message || "Upload failed");
      }
    } catch {
      setUploadError("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const toggleGalleryPicker = async () => {
    const next = !showPicker;
    setShowPicker(next);
    if (next && galleryAssets.length === 0) {
      setLoadingGallery(true);
      try {
        const res = await fetch("/api/admin/upload");
        const data = await res.json();
        if (data.success && Array.isArray(data.images)) {
          setGalleryAssets(data.images);
        }
      } catch {
        // Ignore silently
      } finally {
        setLoadingGallery(false);
      }
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
        {/* Live Thumbnail */}
        <div className="w-20 h-14 rounded-lg border border-slate-200 bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-5 h-5 text-slate-400" />
          )}
        </div>

        <div className="flex-1 space-y-1.5 min-w-0">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/60 text-[12px] text-slate-900 font-mono focus:bg-white focus:border-blue-500 focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold cursor-pointer transition-colors">
              {uploading ? (
                <RefreshCw className="w-3 h-3 animate-spin" />
              ) : (
                <Upload className="w-3 h-3" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleFileChange}
                disabled={uploading}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={toggleGalleryPicker}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-[10px] font-bold cursor-pointer transition-colors"
            >
              <ImageIcon className="w-3 h-3 text-slate-500" />
              <span>{showPicker ? "Hide Library" : "Pick Existing Image"}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] text-rose-600 hover:bg-rose-50 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {uploadError && (
            <p className="text-[10px] text-rose-600 font-semibold">{uploadError}</p>
          )}
        </div>
      </div>

      {/* Inline Media Picker Grid */}
      {showPicker && (
        <div className="mt-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 max-h-48 overflow-y-auto custom-scrollbar">
          {loadingGallery ? (
            <div className="py-4 text-center text-[11px] text-slate-500">Loading media library...</div>
          ) : galleryAssets.length === 0 ? (
            <div className="py-4 text-center text-[11px] text-slate-500">No images found.</div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {galleryAssets.map((asset) => {
                const isSelected = value === asset.url;
                return (
                  <button
                    key={asset.url}
                    type="button"
                    onClick={() => {
                      onChange(asset.url);
                      setShowPicker(false);
                    }}
                    title={asset.name}
                    className={`group relative rounded-lg overflow-hidden border h-16 cursor-pointer transition-all ${
                      isSelected
                        ? "border-blue-600 ring-2 ring-blue-500/30"
                        : "border-slate-200 hover:border-blue-400"
                    }`}
                  >
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="w-full h-full object-cover"
                    />
                    {isSelected && (
                      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 bg-black/70 text-white text-[9px] px-1 py-0.5 truncate">
                      {asset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
