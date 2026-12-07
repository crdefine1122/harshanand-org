"use client";

import React, { useCallback, useEffect, useState } from "react";
import AdminImageField from "./AdminImageField";
import type {
  InitiativeAccentTheme,
  InitiativeCategory,
  InitiativeItemCms,
  InitiativesPageSettings,
} from "@/lib/initiatives-cms-defaults";
import { DEFAULT_INITIATIVES_SETTINGS } from "@/lib/initiatives-cms-defaults";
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
  Layers,
  FileText,
} from "lucide-react";

const ICON_OPTIONS = [
  "TrendingUp",
  "HeartPulse",
  "GraduationCap",
  "Landmark",
  "Building2",
  "Droplets",
  "SunMedium",
  "Briefcase",
  "ShieldAlert",
  "Scale",
  "Sprout",
  "Users",
];

const THEME_OPTIONS: InitiativeAccentTheme[] = [
  "crimson",
  "emerald",
  "saffron",
  "terracotta",
  "blue",
  "violet",
];

const CATEGORY_OPTIONS: { id: InitiativeCategory; label: string }[] = [
  { id: "economy", label: "Economy & Farmers" },
  { id: "infrastructure", label: "Infrastructure & Water" },
  { id: "education", label: "Education & Youth" },
  { id: "health", label: "Healthcare & Community" },
  { id: "governance", label: "Governance & Safety" },
];

export default function InitiativesCmsManager({ language }: { language: "kn" | "en" }) {
  const [subTab, setSubTab] = useState<"items" | "settings">("items");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const [settings, setSettings] = useState<InitiativesPageSettings>(
    DEFAULT_INITIATIVES_SETTINGS
  );
  const [items, setItems] = useState<InitiativeItemCms[]>([]);
  const [itemModal, setItemModal] = useState<Partial<InitiativeItemCms> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/initiatives", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings || DEFAULT_INITIATIVES_SETTINGS);
        setItems(data.items || []);
      } else {
        setErrorMsg(data.message || "Failed to load Initiatives CMS data.");
      }
    } catch {
      setErrorMsg("Network error loading Initiatives CMS data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/initiatives", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.settings) setSettings(data.settings);
        showToast("Initiatives page hero & CTA settings saved live!");
      } else {
        setErrorMsg(data.message || "Failed to save settings.");
      }
    } catch {
      setErrorMsg("Network error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const saveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemModal) return;
    setSaving(true);
    setErrorMsg("");
    try {
      const method = itemModal.id ? "PUT" : "POST";
      const res = await fetch("/api/admin/initiatives/items", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemModal),
      });
      const data = await res.json();
      if (data.success) {
        setItemModal(null);
        await loadAll();
        showToast(itemModal.id ? "Initiative updated!" : "New initiative published!");
      } else {
        setErrorMsg(data.message || "Failed to save initiative.");
      }
    } catch {
      setErrorMsg("Network error saving initiative.");
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (id: number) => {
    if (!confirm("Delete this initiative card permanently?")) return;
    await fetch(`/api/admin/initiatives/items?id=${id}`, { method: "DELETE" });
    await loadAll();
    showToast("Initiative removed.");
  };

  const visibleItems =
    catFilter === "all" ? items : items.filter((i) => i.category === catFilter);

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-slate-50/70">
      {/* Top Sub-Navigation */}
      <div className="shrink-0 bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab("items")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              subTab === "items"
                ? "bg-blue-600 text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Initiatives Cards ({items.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab("settings")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              subTab === "settings"
                ? "bg-blue-600 text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Hero & CTA Settings</span>
          </button>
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
            href="/initiatives"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center gap-1.5 transition-colors"
          >
            <span>{language === "kn" ? "ಲೈವ್ /initiatives ತೆರೆಯಿರಿ" : "Open /initiatives Live"}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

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

      <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-6 custom-scrollbar">
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-xs flex flex-col items-center gap-2">
            <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
            <span>Loading Initiatives CMS...</span>
          </div>
        ) : subTab === "items" ? (
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                <button
                  type="button"
                  onClick={() => setCatFilter("all")}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                    catFilter === "all"
                      ? "bg-slate-900 text-white"
                      : "bg-white border border-slate-200 text-slate-600"
                  }`}
                >
                  All ({items.length})
                </button>
                {CATEGORY_OPTIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCatFilter(c.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer shrink-0 ${
                      catFilter === c.id
                        ? "bg-slate-900 text-white"
                        : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setItemModal({
                    category: "economy",
                    badge_kn: "",
                    badge_en: "",
                    title_kn: "",
                    title_en: "",
                    description_kn: "",
                    description_en: "",
                    icon_name: "TrendingUp",
                    accent_theme: "crimson",
                    image_url: "",
                    status_label_kn: "ಸಕ್ರಿಯ ಯೋಜನೆ",
                    status_label_en: "Active Priority",
                    sort_order: items.length + 1,
                    is_active: 1,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Initiative</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {visibleItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex gap-3.5 items-start shadow-2xs"
                >
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.title_en}
                      className="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500 text-center px-1 shrink-0">
                      {item.icon_name}
                    </div>
                  )}

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-500">
                        #{item.sort_order} • {item.category} • {item.accent_theme}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          item.is_active
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {item.is_active ? "Active" : "Hidden"}
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900 truncate">
                      {item.title_en}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{item.description_en}</p>
                    <div className="pt-1.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setItemModal(item)}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteItem(item.id)}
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
          <form onSubmit={saveSettings} className="max-w-5xl mx-auto space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
                1. Hero & Section Headings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Hero Badge (KN)" value={settings.hero_badge_kn} onChange={(v) => setSettings({ ...settings, hero_badge_kn: v })} />
                <Field label="Hero Badge (EN)" value={settings.hero_badge_en} onChange={(v) => setSettings({ ...settings, hero_badge_en: v })} />
                <Field label="Hero Title (KN)" value={settings.hero_title_kn} onChange={(v) => setSettings({ ...settings, hero_title_kn: v })} />
                <Field label="Hero Title (EN)" value={settings.hero_title_en} onChange={(v) => setSettings({ ...settings, hero_title_en: v })} />
                <Field label="Hero Highlight (KN)" value={settings.hero_highlight_kn} onChange={(v) => setSettings({ ...settings, hero_highlight_kn: v })} />
                <Field label="Hero Highlight (EN)" value={settings.hero_highlight_en} onChange={(v) => setSettings({ ...settings, hero_highlight_en: v })} />
                <Area label="Hero Subtitle (KN)" value={settings.hero_subtitle_kn} onChange={(v) => setSettings({ ...settings, hero_subtitle_kn: v })} />
                <Area label="Hero Subtitle (EN)" value={settings.hero_subtitle_en} onChange={(v) => setSettings({ ...settings, hero_subtitle_en: v })} />
                <Field label="Section Eyebrow (KN)" value={settings.section_eyebrow_kn} onChange={(v) => setSettings({ ...settings, section_eyebrow_kn: v })} />
                <Field label="Section Eyebrow (EN)" value={settings.section_eyebrow_en} onChange={(v) => setSettings({ ...settings, section_eyebrow_en: v })} />
                <Field label="Section Heading (KN)" value={settings.section_title_kn} onChange={(v) => setSettings({ ...settings, section_title_kn: v })} />
                <Field label="Section Heading (EN)" value={settings.section_title_en} onChange={(v) => setSettings({ ...settings, section_title_en: v })} />
                <Field label="Section Highlight (KN)" value={settings.section_highlight_kn} onChange={(v) => setSettings({ ...settings, section_highlight_kn: v })} />
                <Field label="Section Highlight (EN)" value={settings.section_highlight_en} onChange={(v) => setSettings({ ...settings, section_highlight_en: v })} />
                <Area label="Section Subtitle (KN)" value={settings.section_subtitle_kn} onChange={(v) => setSettings({ ...settings, section_subtitle_kn: v })} />
                <Area label="Section Subtitle (EN)" value={settings.section_subtitle_en} onChange={(v) => setSettings({ ...settings, section_subtitle_en: v })} />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
                2. Bottom Citizen Consultation CTA
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="CTA Title (KN)" value={settings.cta_title_kn} onChange={(v) => setSettings({ ...settings, cta_title_kn: v })} />
                <Field label="CTA Title (EN)" value={settings.cta_title_en} onChange={(v) => setSettings({ ...settings, cta_title_en: v })} />
                <Field label="CTA Highlight (KN)" value={settings.cta_highlight_kn} onChange={(v) => setSettings({ ...settings, cta_highlight_kn: v })} />
                <Field label="CTA Highlight (EN)" value={settings.cta_highlight_en} onChange={(v) => setSettings({ ...settings, cta_highlight_en: v })} />
                <Area label="CTA Subtitle (KN)" value={settings.cta_subtitle_kn} onChange={(v) => setSettings({ ...settings, cta_subtitle_kn: v })} />
                <Area label="CTA Subtitle (EN)" value={settings.cta_subtitle_en} onChange={(v) => setSettings({ ...settings, cta_subtitle_en: v })} />
                <Field label="Button Label (KN)" value={settings.cta_button_kn} onChange={(v) => setSettings({ ...settings, cta_button_kn: v })} />
                <Field label="Button Label (EN)" value={settings.cta_button_en} onChange={(v) => setSettings({ ...settings, cta_button_en: v })} />
                <Field label="Button Link" value={settings.cta_button_href} onChange={(v) => setSettings({ ...settings, cta_button_href: v })} />
                <Field label="Office Helpline" value={settings.cta_helpline} onChange={(v) => setSettings({ ...settings, cta_helpline: v })} />
              </div>
            </div>

            <div className="sticky bottom-3 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>{saving ? "Saving..." : "Save Initiatives Page Settings"}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Add / Edit Initiative Card Modal */}
      {itemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-xs text-slate-900">
                {itemModal.id ? "Edit Initiative Card" : "Create New Initiative Card"}
              </h3>
              <button
                type="button"
                onClick={() => setItemModal(null)}
                className="w-6 h-6 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <form onSubmit={saveItem} className="p-4 space-y-3 max-h-[82vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Title (Kannada) *" required value={itemModal.title_kn || ""} onChange={(v) => setItemModal({ ...itemModal, title_kn: v })} />
                <Field label="Title (English) *" required value={itemModal.title_en || ""} onChange={(v) => setItemModal({ ...itemModal, title_en: v })} />
                <Field label="Badge Tag (Kannada)" value={itemModal.badge_kn || ""} onChange={(v) => setItemModal({ ...itemModal, badge_kn: v })} />
                <Field label="Badge Tag (English)" value={itemModal.badge_en || ""} onChange={(v) => setItemModal({ ...itemModal, badge_en: v })} />
                <Area label="Description (Kannada) *" required value={itemModal.description_kn || ""} onChange={(v) => setItemModal({ ...itemModal, description_kn: v })} />
                <Area label="Description (English) *" required value={itemModal.description_en || ""} onChange={(v) => setItemModal({ ...itemModal, description_en: v })} />
                <Field label="Status Label (Kannada)" value={itemModal.status_label_kn || ""} onChange={(v) => setItemModal({ ...itemModal, status_label_kn: v })} />
                <Field label="Status Label (English)" value={itemModal.status_label_en || ""} onChange={(v) => setItemModal({ ...itemModal, status_label_en: v })} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={itemModal.category || "economy"}
                    onChange={(e) =>
                      setItemModal({
                        ...itemModal,
                        category: e.target.value as InitiativeCategory,
                      })
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px]"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Icon</label>
                  <select
                    value={itemModal.icon_name || "Landmark"}
                    onChange={(e) => setItemModal({ ...itemModal, icon_name: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px]"
                  >
                    {ICON_OPTIONS.map((ic) => (
                      <option key={ic} value={ic}>{ic}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Theme</label>
                  <select
                    value={itemModal.accent_theme || "crimson"}
                    onChange={(e) =>
                      setItemModal({
                        ...itemModal,
                        accent_theme: e.target.value as InitiativeAccentTheme,
                      })
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px]"
                  >
                    {THEME_OPTIONS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Order</label>
                  <input
                    type="number"
                    value={itemModal.sort_order ?? 1}
                    onChange={(e) =>
                      setItemModal({
                        ...itemModal,
                        sort_order: parseInt(e.target.value || "0", 10) || 0,
                      })
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Visibility</label>
                  <select
                    value={itemModal.is_active ? "1" : "0"}
                    onChange={(e) =>
                      setItemModal({ ...itemModal, is_active: e.target.value === "1" ? 1 : 0 })
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px]"
                  >
                    <option value="1">Active</option>
                    <option value="0">Hidden</option>
                  </select>
                </div>
              </div>

              <AdminImageField
                label="Optional Banner Image (leave blank for gradient header)"
                value={itemModal.image_url || ""}
                onChange={(url) => setItemModal({ ...itemModal, image_url: url })}
              />

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setItemModal(null)}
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
                  <span>{saving ? "Saving..." : "Save Initiative"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function Field({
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

function Area({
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
