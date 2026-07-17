"use client";

import { useEffect, useState } from "react";
import { Globe, Save, ImageIcon, Loader2, Sparkles, Eye } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

import {
  useSeoSettings,
  useUpdateSeoSettings,
} from "@/hooks/client/seo/useSeoSettings";
import { getImageUrl } from "@/utils/getImageUrl";

export default function SEOSettingsForm() {
  const { data, isLoading } = useSeoSettings();
  const { mutateAsync, isPending } = useUpdateSeoSettings();

  const [form, setForm] = useState({
    name: "",
    meta_title: "",
    meta_description: "",
    meta_keywords: "",
  });

  const [logo, setLogo] = useState<File | null>(null);
  const [favicon, setFavicon] = useState<File | null>(null);

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [faviconPreview, setFaviconPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!data) return;

    setForm({
      name: data.name || "",
      meta_title: data.meta_title || "",
      meta_description: data.meta_description || "",
      meta_keywords: data.meta_keywords || "",
    });

    setLogoPreview(getImageUrl(data.logo));
    setFaviconPreview(getImageUrl(data.favicon));
  }, [data]);

  const handleSubmit = async () => {
    try {
      await mutateAsync({
        ...form,
        logo,
        favicon,
      });
      toast.success("SEO settings updated successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update SEO settings");
    }
  };

  if (isLoading) {
    return (
      <Card className="border border-border/60 shadow-md bg-card max-w-5xl mx-auto">
        <CardContent className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="relative flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary relative z-10" />
            <div className="absolute h-12 w-12 rounded-full border border-primary/20 animate-ping" />
          </div>
          <p className="text-sm font-medium text-muted-foreground tracking-wide">
            Retrieving optimization engine settings...
          </p>
        </CardContent>
      </Card>
    );
  }

  // Length calculation for progress micro-indicators
  const titlePercentage = Math.min((form.meta_title.length / 60) * 100, 100);
  const descPercentage = Math.min((form.meta_description.length / 160) * 100, 100);

  return (
    <div>
      <Card className="border border-border/50 shadow-md bg-card overflow-hidden">
        <CardHeader className="bg-muted/30 pb-6 border-b border-border/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight flex items-center gap-2.5">
                <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                  <Globe className="h-5 w-5" />
                </div>
                SEO & Branding Configuration
              </CardTitle>
              <CardDescription className="text-sm">
                Optimize how your application looks across search results, social shares, and browser tabs.
              </CardDescription>
            </div>
            
            <Button
              onClick={handleSubmit}
              disabled={isPending}
              className="shadow-sm font-medium min-w-[140px]"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving Changes
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6 md:p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left/Middle Column: Inputs */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wide text-foreground flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" /> Identity Settings
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="site-name" className="text-xs font-medium text-muted-foreground">
                    Website Name
                  </Label>
                  <Input
                    id="site-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="My Awesome Platform"
                    className="bg-background/50 border-border/80 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary transition-all duration-200"
                  />
                </div>
              </div>

              <Separator className="bg-border/60" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wide text-foreground flex items-center gap-2">
                  Search Performance (Metadata)
                </h3>

                {/* Meta Title */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="meta-title" className="text-xs font-medium text-muted-foreground">
                      Meta Title
                    </Label>
                    <span className={`text-[10px] font-mono transition-colors ${form.meta_title.length > 60 ? 'text-destructive font-bold' : 'text-muted-foreground'}`}>
                      {form.meta_title.length}/60 chars
                    </span>
                  </div>
                  <Input
                    id="meta-title"
                    value={form.meta_title}
                    onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
                    placeholder="Premium Accommodations in Kathmandu | BrandName"
                    className="bg-background/50 border-border/80 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary transition-all duration-200"
                  />
                  <Progress value={titlePercentage} className={`h-1 transition-all ${form.meta_title.length > 60 ? '[&>div]:bg-destructive' : '[&>div]:bg-primary'}`} />
                </div>

                {/* Meta Description */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="meta-description" className="text-xs font-medium text-muted-foreground">
                      Meta Description
                    </Label>
                    <span className={`text-[10px] font-mono transition-colors ${form.meta_description.length > 160 ? 'text-destructive font-bold' : 'text-muted-foreground'}`}>
                      {form.meta_description.length}/160 chars
                    </span>
                  </div>
                  <Textarea
                    id="meta-description"
                    value={form.meta_description}
                    onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
                    placeholder="Experience boutique hospitality in the heart of the city. Discover our ultra-modern amenities, signature dining options, and customized travel packages..."
                    rows={4}
                    className="bg-background/50 border-border/80 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary transition-all duration-200 resize-none"
                  />
                  <Progress value={descPercentage} className={`h-1 transition-all ${form.meta_description.length > 160 ? '[&>div]:bg-destructive' : '[&>div]:bg-primary'}`} />
                </div>

                {/* Meta Keywords */}
                <div className="space-y-2">
                  <Label htmlFor="meta-keywords" className="text-xs font-medium text-muted-foreground">
                    Keywords <span className="text-[10px] text-muted-foreground/70">(Comma separated)</span>
                  </Label>
                  <Input
                    id="meta-keywords"
                    value={form.meta_keywords}
                    onChange={(e) => setForm({ ...form, meta_keywords: e.target.value })}
                    placeholder="boutique hotel, luxury stay, travel kathmandu"
                    className="bg-background/50 border-border/80 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary transition-all duration-200"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Google Live Snippet Preview */}
            <div className="lg:col-span-1 space-y-6">
              <div className="sticky top-6 space-y-5">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold tracking-wide text-foreground flex items-center gap-2">
                    <Eye className="h-4 w-4 text-muted-foreground" /> Google Search Preview
                  </h3>
                  <p className="text-xs text-muted-foreground leading-normal">
                    This is an approximation of how your page structure will present to searchers.
                  </p>
                </div>

                {/* Google Snippet Card */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 dark:bg-muted/5 shadow-inner space-y-1.5 font-sans overflow-hidden max-w-full">
                  <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 truncate">
                    <div className="h-4 w-4 rounded-full bg-muted border flex items-center justify-center overflow-hidden flex-shrink-0">
                      {faviconPreview ? (
                        <img src={faviconPreview} alt="Favicon" className="h-2.5 w-2.5 object-contain" />
                      ) : (
                        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                      )}
                    </div>
                    <span className="truncate">https://yourdomain.com</span>
                    <span className="text-muted-foreground/60 text-[10px]">› path</span>
                  </div>
                  <h4 className="text-[#1a0dab] dark:text-[#8ab4f8] text-[19px] hover:underline cursor-pointer font-medium leading-tight truncate">
                    {form.meta_title || form.name || "Please enter a meta title..."}
                  </h4>
                  <p className="text-[#4d5156] dark:text-[#bdc1c6] text-[14px] leading-relaxed break-words line-clamp-2">
                    {form.meta_description || "Provide an engaging description layout here to capture user CTR details directly from search engine crawlers."}
                  </p>
                </div>

                {/* Imagery Upload Elements Container */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Asset Assets</h3>
                  
                  {/* Logo Upload Box */}
                  <div className="space-y-1.5">
                    <Label className="text-[11px] font-medium text-muted-foreground">Logo Asset</Label>
                    <div className="relative group flex items-center gap-3 p-3 rounded-lg border border-dashed border-border hover:border-primary/50 bg-background/40 transition-all">
                      <div className="h-12 w-12 rounded-md border border-border bg-background flex-shrink-0 flex items-center justify-center overflow-hidden">
                        {logoPreview ? (
                          <img src={logoPreview} alt="Logo" className="h-full w-full object-contain p-0.5" />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-muted-foreground/60" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setLogo(file);
                            if (file) setLogoPreview(URL.createObjectURL(file));
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                          {logo ? logo.name : "Choose application logo"}
                        </p>
                        <p className="text-[10px] text-muted-foreground">PNG/SVG transparent aspect</p>
                      </div>
                    </div>
                  </div>

                  {/* Favicon Upload Box */}
                  <div className="space-y-1.5">
                    <Label className="text-[11px] font-medium text-muted-foreground">Tab Favicon</Label>
                    <div className="relative group flex items-center gap-3 p-3 rounded-lg border border-dashed border-border hover:border-primary/50 bg-background/40 transition-all">
                      <div className="h-12 w-12 rounded-md border border-border bg-background flex-shrink-0 flex items-center justify-center overflow-hidden">
                        {faviconPreview ? (
                          <img src={faviconPreview} alt="Favicon" className="h-6 w-6 object-contain" />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-muted-foreground/60" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setFavicon(file);
                            if (file) setFaviconPreview(URL.createObjectURL(file));
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                          {favicon ? favicon.name : "Choose shortcut icon"}
                        </p>
                        <p className="text-[10px] text-muted-foreground">ICO/PNG 1:1 scale ratios</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </CardContent>
      </Card>
    </div>
  );
}