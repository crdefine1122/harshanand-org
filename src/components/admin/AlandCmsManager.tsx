"use client";

import React, { useCallback, useEffect, useState } from "react";
import AdminImageField from "./AdminImageField";
import type {
  AlandGalleryItem,
  AlandHobli,
  AlandPageSettings,
  AlandRoadmapItem,
} from "@/lib/aland-cms-defaults";
import { DEFAULT_ALAND_SETTINGS } from "@/lib/aland-cms-defaults";
import {
  Save,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  X,
  MapPin,
  Layers,
  Image as ImageIcon,
  FileText,
  Eye,
  EyeOff,
} from "lucide-react";

type CmsSubTab = "settings" | "hoblis" | "roadmap" | "gallery";

const ICON_OPTIONS = [
  "Sprout",
  "GraduationCap",
  "Hospital",
  "Droplets",
  "Building2",
  "Users",
  "ShieldCheck",
  "Landmark",
  "Award",
  "HeartHandshake",
  "Flame",
  "MapPin",
];

const THEME_OPTIONS: AlandRoadmapItem["accent_theme"][] = [
  "crimson",
  "emerald",
  "saffron",
  "terracotta",
  "blue",
  "violet",
];

export default function AlandCmsManager({ language }: { language: "kn" | "en" }) {
  const [subTab, setSubTab] = useState<CmsSubTab>("settings");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const [settings, setSettings] = useState<AlandPageSettings>(DEFAULT_ALAND_SETTINGS);
  const [hoblis, setHoblis] = useState<AlandHobli[]>([]);
  const [roadmap, setRoadmap] = useState<AlandRoadmapItem[]>([]);
  const [gallery, setGallery] = useState<AlandGalleryItem[]>([]);

  // Modal states
  const [hobliModal, setHobliModal] = useState<Partial<AlandHobli> | null>(null);
  const [roadmapModal, setRoadmapModal] = useState<
    (Partial<AlandRoadmapItem> & { highlightsKnText?: string; highlightsEnText?: string }) | null
  >(null);
  const [galleryModal, setGalleryModal] = useState<Partial<AlandGalleryItem> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/aland", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings || DEFAULT_ALAND_SETTINGS);
        setHoblis(data.hoblis || []);
        setRoadmap(data.roadmap || []);
        setGallery(data.gallery || []);
      } else {
        setErrorMsg(data.message || "Failed to load Aland CMS data.");
      }
    } catch {
      setErrorMsg("Network error loading Aland CMS data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/aland", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.settings) setSettings(data.settings);
        showToast("Aland page content, images & KPIs saved live!");
      } else {
        setErrorMsg(data.message || "Failed to save settings.");
      }
    } catch {
      setErrorMsg("Network error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const updateMetric = (index: number, field: string, value: string) => {
    setSettings((prev) => {
      const nextMetrics = [...prev.metrics];
      nextMetrics[index] = { ...nextMetrics[index], [field]: value };
      return { ...prev, metrics: nextMetrics };
    });
  };

  // --- HOBLIS CRUD ---
  const saveHobli = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hobliModal) return;
    setSaving(true);
    setErrorMsg("");
    try {
      const method = hobliModal.id ? "PUT" : "POST";
      const res = await fetch("/api/admin/aland/hoblis", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hobliModal),
      });
      const data = await res.json();
      if (data.success) {
        setHobliModal(null);
        await loadAll();
        showToast(hobliModal.id ? "Hobli updated!" : "New Hobli added!");
      } else {
        setErrorMsg(data.message || "Failed to save Hobli.");
      }
    } catch {
      setErrorMsg("Network error saving Hobli.");
    } finally {
      setSaving(false);
    }
  };

  const deleteHobli = async (id: number) => {
    if (!confirm("Delete this Hobli permanently?")) return;
    await fetch(`/api/admin/aland/hoblis?id=${id}`, { method: "DELETE" });
    await loadAll();
    showToast("Hobli deleted.");
  };

  // --- ROADMAP CRUD ---
  const saveRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roadmapModal) return;
    setSaving(true);
    setErrorMsg("");
    try {
      const method = roadmapModal.id ? "PUT" : "POST";
      const res = await fetch("/api/admin/aland/roadmap", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...roadmapModal,
          highlights_kn: roadmapModal.highlightsKnText ?? roadmapModal.highlights_kn,
          highlights_en: roadmapModal.highlightsEnText ?? roadmapModal.highlights_en,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setRoadmapModal(null);
        await loadAll();
        showToast(roadmapModal.id ? "Roadmap pillar updated!" : "Roadmap pillar added!");
      } else {
        setErrorMsg(data.message || "Failed to save roadmap item.");
      }
    } catch {
      setErrorMsg("Network error saving roadmap item.");
    } finally {
      setSaving(false);
    }
  };

  const deleteRoadmap = async (id: number) => {
    if (!confirm("Delete this development pillar permanently?")) return;
    await fetch(`/api/admin/aland/roadmap?id=${id}`, { method: "DELETE" });
    await loadAll();
    showToast("Roadmap pillar removed.");
  };

  // --- GALLERY CRUD ---
  const saveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryModal) return;
    setSaving(true);
    setErrorMsg("");
    try {
      const method = galleryModal.id ? "PUT" : "POST";
      const res = await fetch("/api/admin/aland/gallery", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(galleryModal),
      });
      const data = await res.json();
      if (data.success) {
        setGalleryModal(null);
        await loadAll();
        showToast(galleryModal.id ? "Gallery image updated!" : "Gallery image added!");
      } else {
        setErrorMsg(data.message || "Failed to save gallery image.");
      }
    } catch {
      setErrorMsg("Network error saving gallery item.");
    } finally {
      setSaving(false);
    }
  };

  const deleteGallery = async (id: number) => {
    if (!confirm("Delete this gallery photo?")) return;
    await fetch(`/api/admin/aland/gallery?id=${id}`, { method: "DELETE" });
    await loadAll();
    showToast("Gallery photo removed.");
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-slate-50/70">
      {/* Top Sub-Navigation & Live Preview Bar */}
      <div className="shrink-0 bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: "settings", label: "Page Content, Hero & KPIs", icon: FileText },
            { id: "hoblis", label: `Hoblis (${hoblis.length})`, icon: MapPin },
            { id: "roadmap", label: `Dev Pillars (${roadmap.length})`, icon: Layers },
            { id: "gallery", label: `Gallery (${gallery.length})`, icon: ImageIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id as CmsSubTab)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                  active
                    ? "bg-blue-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadAll}
            disabled={loading}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin text-blue-600" : ""}`} />
            <span>Reload</span>
          </button>
          <a
            href="/aland"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center gap-1.5 transition-colors"
          >
            <span>{language === "kn" ? "ಲೈವ್ /aland ತೆರೆಯಿರಿ" : "Open /aland Live"}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Alert Error */}
      {errorMsg && (
        <div className="mx-3 sm:mx-6 mt-3 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[11px] flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMsg}</span>
          </span>
          <button type="button" onClick={() => setErrorMsg("")} className="cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Scrollable Workspace */}
      <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-6 custom-scrollbar">
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-xs flex flex-col items-center gap-2">
            <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
            <span>Loading Aland CMS configuration...</span>
          </div>
        ) : subTab === "settings" ? (
          /* ================================================================
             SUB-TAB 1: PAGE CONTENT, HERO, OVERVIEW, KPIS & OFFICE BANNER
             ================================================================ */
          <form onSubmit={handleSaveSettings} className="max-w-5xl mx-auto space-y-5">
            {/* Hero Block */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
                1. Hero Banner Section
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField label="Badge (Kannada)" value={settings.hero_badge_kn} onChange={(v) => setSettings({ ...settings, hero_badge_kn: v })} />
                <TextField label="Badge (English)" value={settings.hero_badge_en} onChange={(v) => setSettings({ ...settings, hero_badge_en: v })} />
                <TextField label="Title Line 1 (Kannada)" value={settings.hero_title_kn} onChange={(v) => setSettings({ ...settings, hero_title_kn: v })} />
                <TextField label="Title Line 1 (English)" value={settings.hero_title_en} onChange={(v) => setSettings({ ...settings, hero_title_en: v })} />
                <TextField label="Highlighted Title (Kannada)" value={settings.hero_highlight_kn} onChange={(v) => setSettings({ ...settings, hero_highlight_kn: v })} />
                <TextField label="Highlighted Title (English)" value={settings.hero_highlight_en} onChange={(v) => setSettings({ ...settings, hero_highlight_en: v })} />
                <TextAreaField label="Subtitle (Kannada)" value={settings.hero_subtitle_kn} onChange={(v) => setSettings({ ...settings, hero_subtitle_kn: v })} />
                <TextAreaField label="Subtitle (English)" value={settings.hero_subtitle_en} onChange={(v) => setSettings({ ...settings, hero_subtitle_en: v })} />
              </div>

              <AdminImageField
                label="Hero Main Feature Image"
                value={settings.hero_image_url}
                onChange={(url) => setSettings({ ...settings, hero_image_url: url })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <TextField label="Primary CTA (KN)" value={settings.hero_cta_primary_kn} onChange={(v) => setSettings({ ...settings, hero_cta_primary_kn: v })} />
                <TextField label="Primary CTA (EN)" value={settings.hero_cta_primary_en} onChange={(v) => setSettings({ ...settings, hero_cta_primary_en: v })} />
                <TextField label="Primary CTA Link" value={settings.hero_cta_primary_href} onChange={(v) => setSettings({ ...settings, hero_cta_primary_href: v })} />
                <TextField label="Secondary CTA (KN)" value={settings.hero_cta_secondary_kn} onChange={(v) => setSettings({ ...settings, hero_cta_secondary_kn: v })} />
                <TextField label="Secondary CTA (EN)" value={settings.hero_cta_secondary_en} onChange={(v) => setSettings({ ...settings, hero_cta_secondary_en: v })} />
                <TextField label="Secondary CTA Link" value={settings.hero_cta_secondary_href} onChange={(v) => setSettings({ ...settings, hero_cta_secondary_href: v })} />
              </div>
            </div>

            {/* Overview & Metrics Block */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
                2. Constituency Overview & 4 KPI Metrics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField label="Overview Eyebrow (KN)" value={settings.overview_eyebrow_kn} onChange={(v) => setSettings({ ...settings, overview_eyebrow_kn: v })} />
                <TextField label="Overview Eyebrow (EN)" value={settings.overview_eyebrow_en} onChange={(v) => setSettings({ ...settings, overview_eyebrow_en: v })} />
                <TextField label="Overview Heading (KN)" value={settings.overview_title_kn} onChange={(v) => setSettings({ ...settings, overview_title_kn: v })} />
                <TextField label="Overview Heading (EN)" value={settings.overview_title_en} onChange={(v) => setSettings({ ...settings, overview_title_en: v })} />
                <TextField label="Overview Highlight (KN)" value={settings.overview_highlight_kn} onChange={(v) => setSettings({ ...settings, overview_highlight_kn: v })} />
                <TextField label="Overview Highlight (EN)" value={settings.overview_highlight_en} onChange={(v) => setSettings({ ...settings, overview_highlight_en: v })} />
                <TextAreaField label="Overview Narrative (KN)" value={settings.overview_body_kn} onChange={(v) => setSettings({ ...settings, overview_body_kn: v })} />
                <TextAreaField label="Overview Narrative (EN)" value={settings.overview_body_en} onChange={(v) => setSettings({ ...settings, overview_body_en: v })} />
                <TextField label="Hero Photo Overlay Tag (KN)" value={settings.overview_caption_tag_kn} onChange={(v) => setSettings({ ...settings, overview_caption_tag_kn: v })} />
                <TextField label="Hero Photo Overlay Tag (EN)" value={settings.overview_caption_tag_en} onChange={(v) => setSettings({ ...settings, overview_caption_tag_en: v })} />
                <TextField label="Hero Photo Overlay Text (KN)" value={settings.overview_caption_text_kn} onChange={(v) => setSettings({ ...settings, overview_caption_text_kn: v })} />
                <TextField label="Hero Photo Overlay Text (EN)" value={settings.overview_caption_text_en} onChange={(v) => setSettings({ ...settings, overview_caption_text_en: v })} />
              </div>

              <AdminImageField
                label="Overview Side Image"
                value={settings.overview_image_url}
                onChange={(url) => setSettings({ ...settings, overview_image_url: url })}
              />

              <div className="pt-2">
                <span className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-2">
                  4 Highlight KPI Counters
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {settings.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 grid grid-cols-2 gap-2">
                      <TextField label={`#${idx + 1} Value`} value={m.value} onChange={(v) => updateMetric(idx, "value", v)} />
                      <TextField label="Label (EN)" value={m.label_en} onChange={(v) => updateMetric(idx, "label_en", v)} />
                      <TextField label="Label (KN)" value={m.label_kn} onChange={(v) => updateMetric(idx, "label_kn", v)} />
                      <TextField label="Sublabel (EN)" value={m.sublabel_en || ""} onChange={(v) => updateMetric(idx, "sublabel_en", v)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section Headings */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
                3. Section Headings & Subtitles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField label="Hoblis Section Title (KN)" value={settings.hoblis_title_kn} onChange={(v) => setSettings({ ...settings, hoblis_title_kn: v })} />
                <TextField label="Hoblis Section Title (EN)" value={settings.hoblis_title_en} onChange={(v) => setSettings({ ...settings, hoblis_title_en: v })} />
                <TextField label="Roadmap Section Title (KN)" value={settings.roadmap_title_kn} onChange={(v) => setSettings({ ...settings, roadmap_title_kn: v })} />
                <TextField label="Roadmap Section Title (EN)" value={settings.roadmap_title_en} onChange={(v) => setSettings({ ...settings, roadmap_title_en: v })} />
                <TextField label="Gallery Section Title (KN)" value={settings.gallery_title_kn} onChange={(v) => setSettings({ ...settings, gallery_title_kn: v })} />
                <TextField label="Gallery Section Title (EN)" value={settings.gallery_title_en} onChange={(v) => setSettings({ ...settings, gallery_title_en: v })} />
              </div>
            </div>

            {/* Office CTA Block */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
                4. Aland Secretariat Office Banner
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField label="Office Badge (KN)" value={settings.office_badge_kn} onChange={(v) => setSettings({ ...settings, office_badge_kn: v })} />
                <TextField label="Office Badge (EN)" value={settings.office_badge_en} onChange={(v) => setSettings({ ...settings, office_badge_en: v })} />
                <TextField label="Banner Title (KN)" value={settings.office_title_kn} onChange={(v) => setSettings({ ...settings, office_title_kn: v })} />
                <TextField label="Banner Title (EN)" value={settings.office_title_en} onChange={(v) => setSettings({ ...settings, office_title_en: v })} />
                <TextField label="Address (KN)" value={settings.office_address_kn} onChange={(v) => setSettings({ ...settings, office_address_kn: v })} />
                <TextField label="Address (EN)" value={settings.office_address_en} onChange={(v) => setSettings({ ...settings, office_address_en: v })} />
                <TextField label="Office Hours (KN)" value={settings.office_hours_kn} onChange={(v) => setSettings({ ...settings, office_hours_kn: v })} />
                <TextField label="Office Hours (EN)" value={settings.office_hours_en} onChange={(v) => setSettings({ ...settings, office_hours_en: v })} />
                <TextField label="Helpline Phone" value={settings.office_helpline} onChange={(v) => setSettings({ ...settings, office_helpline: v })} />
                <TextField label="Button Label (EN)" value={settings.office_cta_label_en} onChange={(v) => setSettings({ ...settings, office_cta_label_en: v })} />
              </div>
            </div>

            <div className="sticky bottom-3 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>{saving ? "Saving..." : "Save All Page Settings"}</span>
              </button>
            </div>
          </form>
        ) : subTab === "hoblis" ? (
          /* ================================================================
             SUB-TAB 2: HOBLIS DIRECTORY MANAGER
             ================================================================ */
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-600 font-medium">
                Manage the interactive Hoblis directory tabs displayed on /aland.
              </p>
              <button
                type="button"
                onClick={() =>
                  setHobliModal({
                    name_kn: "",
                    name_en: "",
                    tagline_kn: "",
                    tagline_en: "",
                    description_kn: "",
                    description_en: "",
                    villages_count: 25,
                    key_highlights_kn: "",
                    key_highlights_en: "",
                    image_url: "/images/townhall-aland.jpg",
                    sort_order: hoblis.length + 1,
                    is_active: 1,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Hobli</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {hoblis.map((h) => (
                <div
                  key={h.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex gap-3.5 items-start shadow-2xs"
                >
                  <img
                    src={h.image_url || "/images/townhall-aland.jpg"}
                    alt={h.name_en}
                    className="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        Order #{h.sort_order} • {h.villages_count} Villages
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          h.is_active ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {h.is_active ? "Active" : "Hidden"}
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900 truncate">
                      {h.name_en} / {h.name_kn}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{h.description_en}</p>
                    <div className="pt-1.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setHobliModal(h)}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteHobli(h.id)}
                        className="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : subTab === "roadmap" ? (
          /* ================================================================
             SUB-TAB 3: DEVELOPMENT ROADMAP PILLARS MANAGER
             ================================================================ */
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-600 font-medium">
                Manage the Development Pillars & sector cards displayed on /aland.
              </p>
              <button
                type="button"
                onClick={() =>
                  setRoadmapModal({
                    badge_kn: "",
                    badge_en: "",
                    title_kn: "",
                    title_en: "",
                    description_kn: "",
                    description_en: "",
                    icon_name: "Sprout",
                    accent_theme: "crimson",
                    image_url: "",
                    highlightsKnText: "",
                    highlightsEnText: "",
                    sort_order: roadmap.length + 1,
                    is_active: 1,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Sector Pillar</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {roadmap.map((r) => (
                <div
                  key={r.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex gap-3.5 items-start shadow-2xs"
                >
                  {r.image_url ? (
                    <img
                      src={r.image_url}
                      alt={r.title_en}
                      className="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0">
                      {r.icon_name}
                    </div>
                  )}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-500">
                        #{r.sort_order} • {r.accent_theme} • {r.icon_name}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          r.is_active ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {r.is_active ? "Active" : "Hidden"}
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900 truncate">{r.title_en}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{r.description_en}</p>
                    <div className="pt-1.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setRoadmapModal({
                            ...r,
                            highlightsKnText: (r.highlights_kn || []).join("\n"),
                            highlightsEnText: (r.highlights_en || []).join("\n"),
                          })
                        }
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteRoadmap(r.id)}
                        className="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* ================================================================
             SUB-TAB 4: GALLERY & MEDIA MANAGER
             ================================================================ */
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-600 font-medium">
                Upload and manage photos displayed in the Aland Gallery grid.
              </p>
              <button
                type="button"
                onClick={() =>
                  setGalleryModal({
                    title_kn: "",
                    title_en: "",
                    caption_kn: "",
                    caption_en: "",
                    category: "landmarks",
                    image_url: "",
                    sort_order: gallery.length + 1,
                    is_active: 1,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Gallery Photo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col justify-between"
                >
                  <div className="relative h-40 bg-slate-100">
                    <img src={g.image_url} alt={g.title_en} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold uppercase">
                      {g.category}
                    </span>
                    <span
                      className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${
                        g.is_active ? "bg-emerald-600 text-white" : "bg-slate-600 text-white"
                      }`}
                    >
                      {g.is_active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {g.is_active ? "Live" : "Hidden"}
                    </span>
                  </div>
                  <div className="p-3.5 space-y-1.5">
                    <h4 className="text-xs font-extrabold text-slate-900 truncate">{g.title_en}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{g.caption_en}</p>
                    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                      <span className="text-[10px] font-mono text-slate-400">Order #{g.sort_order}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setGalleryModal(g)}
                          className="px-2 py-1 rounded bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-[10px] font-bold cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGallery(g.id)}
                          className="px-2 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-bold cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          HOBLI EDIT / CREATE MODAL
          ==================================================================== */}
      {hobliModal && (
        <ModalWrapper
          title={hobliModal.id ? "Edit Hobli Details" : "Add New Hobli"}
          onClose={() => setHobliModal(null)}
        >
          <form onSubmit={saveHobli} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Name (Kannada) *" required value={hobliModal.name_kn || ""} onChange={(v) => setHobliModal({ ...hobliModal, name_kn: v })} />
              <TextField label="Name (English) *" required value={hobliModal.name_en || ""} onChange={(v) => setHobliModal({ ...hobliModal, name_en: v })} />
              <TextField label="Tagline (Kannada)" value={hobliModal.tagline_kn || ""} onChange={(v) => setHobliModal({ ...hobliModal, tagline_kn: v })} />
              <TextField label="Tagline (English)" value={hobliModal.tagline_en || ""} onChange={(v) => setHobliModal({ ...hobliModal, tagline_en: v })} />
              <TextAreaField label="Description (Kannada) *" required value={hobliModal.description_kn || ""} onChange={(v) => setHobliModal({ ...hobliModal, description_kn: v })} />
              <TextAreaField label="Description (English) *" required value={hobliModal.description_en || ""} onChange={(v) => setHobliModal({ ...hobliModal, description_en: v })} />
              <TextField label="Highlights (KN, separate by •)" value={hobliModal.key_highlights_kn || ""} onChange={(v) => setHobliModal({ ...hobliModal, key_highlights_kn: v })} />
              <TextField label="Highlights (EN, separate by •)" value={hobliModal.key_highlights_en || ""} onChange={(v) => setHobliModal({ ...hobliModal, key_highlights_en: v })} />
            </div>
            <AdminImageField label="Hobli Feature Photo" value={hobliModal.image_url || ""} onChange={(url) => setHobliModal({ ...hobliModal, image_url: url })} />
            <div className="grid grid-cols-3 gap-3">
              <NumberField label="Villages Count" value={hobliModal.villages_count ?? 0} onChange={(v) => setHobliModal({ ...hobliModal, villages_count: v })} />
              <NumberField label="Sort Order" value={hobliModal.sort_order ?? 1} onChange={(v) => setHobliModal({ ...hobliModal, sort_order: v })} />
              <ActiveToggle value={hobliModal.is_active ?? 1} onChange={(v) => setHobliModal({ ...hobliModal, is_active: v })} />
            </div>
            <ModalFooter saving={saving} onClose={() => setHobliModal(null)} />
          </form>
        </ModalWrapper>
      )}

      {/* ====================================================================
          ROADMAP EDIT / CREATE MODAL
          ==================================================================== */}
      {roadmapModal && (
        <ModalWrapper
          title={roadmapModal.id ? "Edit Development Pillar" : "Add Development Pillar"}
          onClose={() => setRoadmapModal(null)}
        >
          <form onSubmit={saveRoadmap} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Sector Badge (Kannada)" value={roadmapModal.badge_kn || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, badge_kn: v })} />
              <TextField label="Sector Badge (English)" value={roadmapModal.badge_en || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, badge_en: v })} />
              <TextField label="Title (Kannada) *" required value={roadmapModal.title_kn || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, title_kn: v })} />
              <TextField label="Title (English) *" required value={roadmapModal.title_en || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, title_en: v })} />
              <TextAreaField label="Description (Kannada) *" required value={roadmapModal.description_kn || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, description_kn: v })} />
              <TextAreaField label="Description (English) *" required value={roadmapModal.description_en || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, description_en: v })} />
              <TextAreaField label="Bullets (Kannada, one per line)" value={roadmapModal.highlightsKnText || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, highlightsKnText: v })} />
              <TextAreaField label="Bullets (English, one per line)" value={roadmapModal.highlightsEnText || ""} onChange={(v) => setRoadmapModal({ ...roadmapModal, highlightsEnText: v })} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Icon</label>
                <select
                  value={roadmapModal.icon_name || "Landmark"}
                  onChange={(e) => setRoadmapModal({ ...roadmapModal, icon_name: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[12px]"
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Theme</label>
                <select
                  value={roadmapModal.accent_theme || "crimson"}
                  onChange={(e) =>
                    setRoadmapModal({
                      ...roadmapModal,
                      accent_theme: e.target.value as AlandRoadmapItem["accent_theme"],
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[12px]"
                >
                  {THEME_OPTIONS.map((th) => (
                    <option key={th} value={th}>{th}</option>
                  ))}
                </select>
              </div>
              <NumberField label="Sort Order" value={roadmapModal.sort_order ?? 1} onChange={(v) => setRoadmapModal({ ...roadmapModal, sort_order: v })} />
              <ActiveToggle value={roadmapModal.is_active ?? 1} onChange={(v) => setRoadmapModal({ ...roadmapModal, is_active: v })} />
            </div>
            <AdminImageField label="Optional Sector Thumbnail Image" value={roadmapModal.image_url || ""} onChange={(url) => setRoadmapModal({ ...roadmapModal, image_url: url })} />
            <ModalFooter saving={saving} onClose={() => setRoadmapModal(null)} />
          </form>
        </ModalWrapper>
      )}

      {/* ====================================================================
          GALLERY EDIT / CREATE MODAL
          ==================================================================== */}
      {galleryModal && (
        <ModalWrapper
          title={galleryModal.id ? "Edit Gallery Photo" : "Add Gallery Photo"}
          onClose={() => setGalleryModal(null)}
        >
          <form onSubmit={saveGallery} className="space-y-3">
            <AdminImageField label="Photo *" value={galleryModal.image_url || ""} onChange={(url) => setGalleryModal({ ...galleryModal, image_url: url })} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Title (Kannada) *" required value={galleryModal.title_kn || ""} onChange={(v) => setGalleryModal({ ...galleryModal, title_kn: v })} />
              <TextField label="Title (English) *" required value={galleryModal.title_en || ""} onChange={(v) => setGalleryModal({ ...galleryModal, title_en: v })} />
              <TextAreaField label="Caption (Kannada)" value={galleryModal.caption_kn || ""} onChange={(v) => setGalleryModal({ ...galleryModal, caption_kn: v })} />
              <TextAreaField label="Caption (English)" value={galleryModal.caption_en || ""} onChange={(v) => setGalleryModal({ ...galleryModal, caption_en: v })} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Category</label>
                <select
                  value={galleryModal.category || "landmarks"}
                  onChange={(e) =>
                    setGalleryModal({
                      ...galleryModal,
                      category: e.target.value as AlandGalleryItem["category"],
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[12px]"
                >
                  <option value="landmarks">Landmarks</option>
                  <option value="agriculture">Agriculture</option>
                  <option value="infrastructure">Infrastructure</option>
                  <option value="outreach">Outreach</option>
                </select>
              </div>
              <NumberField label="Sort Order" value={galleryModal.sort_order ?? 1} onChange={(v) => setGalleryModal({ ...galleryModal, sort_order: v })} />
              <ActiveToggle value={galleryModal.is_active ?? 1} onChange={(v) => setGalleryModal({ ...galleryModal, is_active: v })} />
            </div>
            <ModalFooter saving={saving} onClose={() => setGalleryModal(null)} />
          </form>
        </ModalWrapper>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

/* ─── Compact Reusable Form Primitives ─── */
function TextField({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
        {label}
      </label>
      <input
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-[12px] text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
        {label}
      </label>
      <textarea
        rows={2}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-[12px] text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none resize-y"
      />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
}) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
        {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value || "0", 10) || 0)}
        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-[12px] text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
}

function ActiveToggle({
  value,
  onChange,
}: {
  value: number;
  onChange: (val: number) => void;
}) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
        Visibility
      </label>
      <select
        value={value ? "1" : "0"}
        onChange={(e) => onChange(e.target.value === "1" ? 1 : 0)}
        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-[12px] text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
      >
        <option value="1">Published (Visible)</option>
        <option value="0">Hidden (Draft)</option>
      </select>
    </div>
  );
}

function ModalWrapper({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-xs text-slate-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-6 h-6 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="p-4 max-h-[82vh] overflow-y-auto custom-scrollbar">{children}</div>
      </div>
    </div>
  );
}

function ModalFooter({ saving, onClose }: { saving: boolean; onClose: () => void }) {
  return (
    <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
      <button
        type="button"
        onClick={onClose}
        className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={saving}
        className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
      >
        {saving && <RefreshCw className="w-3 h-3 animate-spin" />}
        <span>{saving ? "Saving..." : "Save Changes"}</span>
      </button>
    </div>
  );
}
