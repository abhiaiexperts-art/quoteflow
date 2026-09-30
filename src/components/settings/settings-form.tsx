"use client";

import { useState, useRef } from "react";
import { updateOrganization } from "@/actions/settings";
import { Check, AlertCircle, Loader2, Upload, Trash2, Building } from "lucide-react";
import { toast } from "@/components/ui/toast";
import type { Organization } from "@/types";
import { useTranslation, useLocale } from "@/lib/i18n/context";
import { SUPPORTED_LOCALES, LOCALES_CONFIG, type Locale } from "@/lib/i18n/config";

interface Props {
  organization: Organization | null;
}

export function SettingsForm({ organization }: Props) {
  const { t } = useTranslation();
  const { locale, setLocale } = useLocale();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logoUrl, setLogoUrl] = useState<string>(organization?.logo_url ?? "");
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, SVG, WebP)");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.warning("Image is larger than 2MB. Please select a smaller logo file.");
      return;
    }

    setUploadingLogo(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setLogoUrl(dataUrl);
      setUploadingLogo(false);
      toast.success("Logo uploaded! Remember to save changes.");
    };
    reader.onerror = () => {
      setUploadingLogo(false);
      toast.error("Failed to read image file");
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveLogo() {
    setLogoUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.info("Logo cleared. Save changes to update.");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    formData.set("logo_url", logoUrl);

    const result = await updateOrganization(formData);

    setLoading(false);
    if (!result.success) {
      setError(result.error || "Failed to update settings");
      toast.error(result.error || "Failed to update settings");
    } else {
      setSuccess(true);
      toast.success("Business settings saved successfully!");
      setTimeout(() => setSuccess(false), 4000);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-[var(--color-error)] bg-[var(--color-error-bg)] rounded-[var(--radius-md)] border border-red-200 dark:border-red-900/50">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 p-3 text-sm text-[var(--color-success)] bg-[var(--color-success-bg)] rounded-[var(--radius-md)] border border-emerald-200 dark:border-emerald-900/50">
          <Check className="w-4 h-4 shrink-0" />
          <span>Settings saved successfully!</span>
        </div>
      )}

      {/* Company Logo Section */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">
          Company Brand Logo
        </label>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-dash-bg)]/50">
          {/* Logo Preview */}
          <div className="w-24 h-24 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-white dark:bg-[#1a1e26] flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
            {uploadingLogo ? (
              <Loader2 className="w-6 h-6 text-[var(--color-primary)] animate-spin" />
            ) : logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt="Company Logo Preview"
                className="max-h-full max-w-full object-contain p-2"
              />
            ) : (
              <div className="text-center p-2">
                <Building className="w-6 h-6 text-[var(--color-muted)] mx-auto mb-1" />
                <span className="text-[10px] text-[var(--color-muted)] block">No logo</span>
              </div>
            )}
          </div>

          {/* Upload Controls */}
          <div className="space-y-2 flex-1">
            <p className="text-xs text-[var(--color-muted)]">
              This logo will be displayed on all your quotations, customer view links, and tax invoices. Recommended format: PNG or SVG with transparent background (max 2MB).
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg, image/svg+xml, image/webp"
                onChange={handleFileChange}
                className="hidden"
                id="logo-upload-input"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingLogo}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[var(--color-muted)]" />
                <span>{logoUrl ? "Change Logo" : "Upload Logo"}</span>
              </button>

              {logoUrl && (
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  className="inline-flex items-center gap-1 h-8 px-2.5 rounded-[var(--radius-md)] text-xs font-medium text-red-600 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
            <input type="hidden" name="logo_url" value={logoUrl} />
          </div>
        </div>
      </div>

      {/* Business Name and Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="org-name" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            id="org-name"
            name="name"
            type="text"
            required
            defaultValue={organization?.name ?? ""}
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
          />
        </div>
        <div>
          <label htmlFor="org-email" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Business Email
          </label>
          <input
            id="org-email"
            name="email"
            type="email"
            defaultValue={organization?.email ?? ""}
            placeholder="billing@example.com"
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
          />
        </div>
      </div>

      {/* Phone Number and Tax ID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="org-phone" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Phone Number
          </label>
          <input
            id="org-phone"
            name="phone"
            type="tel"
            defaultValue={organization?.phone ?? ""}
            placeholder="+1 (555) 000-0000"
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
          />
        </div>
        <div>
          <label htmlFor="org-taxid" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Tax ID / GST Number
          </label>
          <input
            id="org-taxid"
            name="tax_id"
            type="text"
            defaultValue={organization?.tax_id ?? ""}
            placeholder="e.g. 27ABCDE1234F1Z5 or EIN"
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
          />
        </div>
      </div>

      {/* Address */}
      <div>
        <label htmlFor="org-address" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
          Address
        </label>
        <textarea
          id="org-address"
          name="address"
          rows={3}
          defaultValue={organization?.address ?? ""}
          placeholder="Street address, City, State, ZIP, Country"
          className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] resize-none"
        />
      </div>

      {/* Preferred Language & Currency */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="preferred-language" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            {t("settings.preferredLanguage")}
          </label>
          <select
            id="preferred-language"
            name="preferred_language"
            defaultValue={organization?.preferred_language || locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
            className="w-full h-10 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] cursor-pointer"
          >
            {SUPPORTED_LOCALES.map((code) => {
              const meta = LOCALES_CONFIG[code];
              return (
                <option key={code} value={code}>
                  {meta.label} ({meta.nativeName})
                </option>
              );
            })}
          </select>
          <p className="text-xs text-[var(--color-muted)] mt-1">
            {t("settings.preferredLanguageDesc")}
          </p>
        </div>

        <div>
          <label htmlFor="org-currency" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            {t("settings.defaultCurrency")}
          </label>
          <select
            id="org-currency"
            name="currency"
            defaultValue={organization?.currency ?? "USD"}
            className="w-full h-10 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] cursor-pointer"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="BRL">BRL (R$)</option>
            <option value="MXN">MXN ($)</option>
            <option value="INR">INR (₹)</option>
            <option value="AED">AED (د.إ)</option>
            <option value="CAD">CAD ($)</option>
            <option value="AUD">AUD ($)</option>
          </select>
          <p className="text-xs text-[var(--color-muted)] mt-1">
            Independent from interface language.
          </p>
        </div>
      </div>

      {/* Quote Prefix */}
      <div>
        <label htmlFor="org-prefix" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
          {t("settings.quotePrefix")}
        </label>
        <input
          id="org-prefix"
          name="quote_prefix"
          type="text"
          maxLength={10}
          defaultValue={organization?.quote_prefix ?? "QF"}
          className="w-full sm:w-1/2 h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] uppercase"
        />
        <p className="text-xs text-[var(--color-muted)] mt-1">
          Example: {organization?.quote_prefix ?? "QF"}-0001
        </p>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {t("common.saving")}
            </>
          ) : (
            t("settings.saveChanges")
          )}
        </button>
      </div>
    </form>
  );
}
