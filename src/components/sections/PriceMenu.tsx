"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import {
  serviceCategories,
  type ServiceCategory,
  type ServiceItem,
  type Duration,
} from "@/data/services";
import { whatsappLink } from "@/data/site";
import { formatVnd, formatMinutes, itemPriceLabel } from "@/lib/format";
import { trackConversion } from "@/lib/gtag";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ServiceDetailDrawer from "@/components/ServiceDetailDrawer";
import {
  Search,
  X,
  Sparkles,
  MessageCircle,
  Calendar,
  Info,
  Clock,
} from "lucide-react";

function hasDurations(cat: ServiceCategory) {
  return cat.items.some((i) => i.durations && i.durations.length > 0);
}

export default function PriceMenu({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["servicesPage"];
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedDurations, setSelectedDurations] = useState<
    Record<string, Duration>
  >({});

  // Active service for Drawer
  const [drawerService, setDrawerService] = useState<ServiceItem | null>(null);
  const [drawerCategoryName, setDrawerCategoryName] = useState<string>("");

  // Filter categories and items based on search and active category
  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return serviceCategories
      .filter((cat) => {
        if (activeCategory !== "all" && cat.id !== activeCategory) {
          return false;
        }
        return true;
      })
      .map((cat) => {
        if (!q) return cat;
        const matchingItems = cat.items.filter((item) => {
          const nameEn = item.name.en.toLowerCase();
          const nameVi = item.name.vi.toLowerCase();
          const descEn = item.desc?.en.toLowerCase() ?? "";
          const descVi = item.desc?.vi.toLowerCase() ?? "";
          return (
            nameEn.includes(q) ||
            nameVi.includes(q) ||
            descEn.includes(q) ||
            descVi.includes(q)
          );
        });
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [search, activeCategory]);

  function getActiveDuration(item: ServiceItem): Duration | undefined {
    if (!item.durations || item.durations.length === 0) return undefined;
    return selectedDurations[item.id] || item.durations[0];
  }

  function handleSelectDuration(itemId: string, duration: Duration) {
    setSelectedDurations((prev) => ({ ...prev, [itemId]: duration }));
  }

  function handleOpenDrawer(item: ServiceItem, catName: string) {
    setDrawerService(item);
    setDrawerCategoryName(catName);
  }

  function handleBookClick(item: ServiceItem, duration?: Duration) {
    trackConversion("booking");
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("prefill-booking", {
          detail: {
            service: item.name[locale],
            duration: duration?.min,
            price: duration?.price,
          },
        }),
      );
      const bookingEl = document.getElementById("booking");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = `/${locale}#booking`;
      }
    }
  }

  function getDirectWhatsappUrl(item: ServiceItem, duration?: Duration) {
    const serviceTitle = item.name[locale];
    let details = serviceTitle;
    if (duration) {
      details += ` (${formatMinutes(duration.min, locale)} - ${formatVnd(duration.price)})`;
    } else if (item.flatPrice) {
      details += ` (${formatVnd(item.flatPrice)})`;
    }
    const msg =
      locale === "vi"
        ? `Xin chào Trần Hằng Spa! Tôi muốn đặt dịch vụ: ${details}. Vui lòng tư vấn giúp tôi nhé!`
        : `Hello Tran Hang Spa! I would like to book: ${details}. Please let me know your availability!`;
    return whatsappLink(msg);
  }

  return (
    <section className="section bg-cream pt-4 sm:pt-8">
      <div className="container">
        {/* Sticky Search & Category Bar */}
        <div className="sticky top-[72px] z-30 mb-10 rounded-3xl border border-line bg-white/95 p-3 sm:p-4 shadow-soft backdrop-blur-md">
          {/* Search Input with high-contrast text */}
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/70" />
            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder || "Tìm kiếm liệu trình (vd: đá nóng, thảo dược, gội đầu, nail)..."}
              className="pl-11 pr-10 bg-white border-line text-ink placeholder:text-charcoal/70 font-medium"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-charcoal/70 hover:bg-sand hover:text-ink transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 py-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                activeCategory === "all"
                  ? "bg-gold-600 text-white shadow-soft font-bold"
                  : "bg-sand/70 text-charcoal hover:bg-gold-100 hover:text-gold-900"
              }`}
            >
              {t.allCategories || "Tất cả dịch vụ"}
            </button>
            {serviceCategories.map((c) => {
              const isActive = activeCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(c.id);
                    const el = document.getElementById(c.id);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? "bg-gold-600 text-white shadow-soft font-bold"
                      : "bg-sand/70 text-charcoal hover:bg-gold-100 hover:text-gold-900"
                  }`}
                >
                  {c.name[locale]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty Result Feedback */}
        {filteredCategories.length === 0 && (
          <div className="rounded-3xl border border-line bg-white p-12 text-center shadow-card">
            <p className="text-base text-muted font-medium">
              {locale === "vi"
                ? "Không tìm thấy liệu trình phù hợp với từ khóa của bạn."
                : "No treatments found matching your search."}
            </p>
            <Button
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="mt-4"
            >
              {locale === "vi" ? "Xem toàn bộ menu" : "View all services"}
            </Button>
          </div>
        )}

        {/* Categories Section */}
        <div className="space-y-16">
          {filteredCategories.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-36">
              {/* Category Header with Image and Blurb */}
              <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border border-line shadow-soft">
                  <Image
                    src={cat.image}
                    alt={cat.name[locale]}
                    width={160}
                    height={160}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-serif text-2xl text-ink sm:text-3xl font-bold">
                      {cat.name[locale]}
                    </h2>
                    <Badge variant="secondary" className="font-sans font-semibold bg-sand text-gold-900 border border-gold-200">
                      {cat.items.length} {locale === "vi" ? "dịch vụ" : "items"}
                    </Badge>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm font-medium text-muted leading-relaxed">
                    {cat.blurb[locale]}
                  </p>
                </div>
              </Reveal>

              <div className="mt-5 h-px w-full bg-gold-line" />

              {/* Tinh gọn: Nếu danh mục không có mốc thời lượng (Nail, Waxing, Mi, Cắt tóc) -> Hiển thị dạng bảng Menu Board 2 cột tinh tế */}
              {!hasDurations(cat) ? (
                <Reveal className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-soft">
                  <div className="grid gap-x-10 gap-y-1 md:grid-cols-2">
                    {cat.items.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleOpenDrawer(item, cat.name[locale])}
                        className="group flex items-center justify-between gap-3 border-b border-dashed border-line py-3.5 px-2.5 -mx-2.5 rounded-xl transition-all hover:bg-sand/30 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm sm:text-base font-semibold text-ink group-hover:text-gold-700 transition-colors">
                              {item.name[locale]}
                            </span>
                            {item.signature && (
                              <Badge variant="signature" className="text-[10px] px-2 py-0">
                                <Sparkles className="mr-1 h-2.5 w-2.5 text-gold-500" />
                                {locale === "vi" ? "Độc quyền" : "Signature"}
                              </Badge>
                            )}
                            {item.bestseller && (
                              <Badge variant="bestseller" className="text-[10px] px-2 py-0">
                                {locale === "vi" ? "Hot" : "Popular"}
                              </Badge>
                            )}
                          </div>
                          {item.desc && (
                            <p className="text-xs text-muted line-clamp-1 mt-0.5 font-normal">
                              {item.desc[locale]}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-serif text-base sm:text-lg font-bold text-gold-700 tabular-nums">
                            {itemPriceLabel(item, locale)}
                          </span>

                          {/* Quick 1-click WhatsApp button */}
                          <a
                            href={getDirectWhatsappUrl(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              trackConversion("booking");
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] shadow-xs transition-transform hover:scale-105 active:scale-95"
                            title={locale === "vi" ? "Nhắn WhatsApp đặt dịch vụ" : "Book via WhatsApp"}
                          >
                            <MessageCircle className="h-4 w-4" />
                          </a>

                          {/* Quick Form Booking button */}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleBookClick(item);
                            }}
                            className="hidden sm:inline-flex h-8 px-2.5 text-xs border-gold-500 text-gold-800 hover:bg-gold-100 font-semibold gap-1"
                          >
                            <Calendar className="h-3 w-3" />
                            {locale === "vi" ? "Đặt" : "Book"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              ) : (
                /* Danh mục có nhiều mốc thời lượng (Body Massage, Foot, Facial, Combos) -> Hiển thị dạng Card tương tác */
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {cat.items.map((item) => {
                    const activeDur = getActiveDuration(item);
                    const itemHasDurations = item.durations && item.durations.length > 0;

                    return (
                      <Reveal key={item.id} as="article">
                        <Card
                          className={`h-full flex flex-col justify-between overflow-hidden hover:shadow-card transition-all duration-300 ${
                            item.signature
                              ? "border-gold-300/80 bg-gradient-to-b from-white to-gold-50/20"
                              : "bg-white"
                          }`}
                        >
                          <CardHeader className="p-5 pb-3">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                  {item.signature && (
                                    <Badge variant="signature">
                                      <Sparkles className="mr-1 h-3 w-3 text-gold-500" />
                                      {locale === "vi" ? "Độc quyền" : "Signature"}
                                    </Badge>
                                  )}
                                  {item.bestseller && (
                                    <Badge variant="bestseller">
                                      {locale === "vi" ? "Yêu thích nhất" : "Popular"}
                                    </Badge>
                                  )}
                                </div>
                                <CardTitle className="text-xl sm:text-2xl hover:text-gold-700 transition-colors">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenDrawer(item, cat.name[locale])}
                                    className="text-left font-bold"
                                  >
                                    {item.name[locale]}
                                  </button>
                                </CardTitle>
                              </div>

                              {/* Info Quick-View Icon Button */}
                              <button
                                type="button"
                                onClick={() => handleOpenDrawer(item, cat.name[locale])}
                                className="rounded-full p-2 text-charcoal/70 hover:bg-gold-50 hover:text-gold-700 transition-colors"
                                title={locale === "vi" ? "Xem chi tiết" : "View details"}
                              >
                                <Info className="h-5 w-5" />
                              </button>
                            </div>

                            {item.desc && (
                              <p className="text-sm text-charcoal/90 line-clamp-2 mt-2 leading-relaxed font-normal">
                                {item.desc[locale]}
                              </p>
                            )}
                          </CardHeader>

                          <CardContent className="p-5 pt-2">
                            {/* Duration Selector Pills (if multi-duration) */}
                            {itemHasDurations ? (
                              <div className="mt-2 space-y-2">
                                <div className="text-xs font-bold uppercase tracking-wider text-charcoal flex items-center gap-1.5">
                                  <Clock className="h-3.5 w-3.5 text-gold-600" />
                                  {locale === "vi" ? "Thời lượng:" : "Duration:"}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {item.durations!.map((d) => {
                                    const isSelected = activeDur?.min === d.min;
                                    return (
                                      <button
                                        key={d.min}
                                        type="button"
                                        onClick={() => handleSelectDuration(item.id, d)}
                                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                                          isSelected
                                            ? "bg-gold-600 text-white shadow-sm font-bold"
                                            : "bg-sand/60 text-charcoal hover:bg-gold-100 hover:text-gold-950 border border-line"
                                        }`}
                                      >
                                        {formatMinutes(d.min, locale)}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : null}

                            {/* Dynamic Price Display */}
                            <div className="mt-4 flex items-baseline justify-between rounded-2xl border border-line bg-sand/30 p-3.5">
                              <span className="text-xs font-semibold text-charcoal/80 uppercase tracking-wide">
                                {itemHasDurations
                                  ? locale === "vi"
                                    ? `Giá (${formatMinutes(activeDur!.min, locale)})`
                                    : `Price (${formatMinutes(activeDur!.min, locale)})`
                                  : locale === "vi"
                                    ? "Mức giá trọn gói"
                                    : "Package Price"}
                              </span>
                              <span className="font-serif text-2xl font-bold text-gold-700">
                                {itemHasDurations
                                  ? formatVnd(activeDur!.price)
                                  : itemPriceLabel(item, locale)}
                              </span>
                            </div>
                          </CardContent>

                          {/* Card Action Buttons (Clean 2 buttons, no redundant 3rd icon) */}
                          <CardFooter className="p-5 pt-0 gap-2.5">
                            <Button
                              asChild
                              variant="default"
                              size="sm"
                              className="flex-1 bg-[#25D366] text-white hover:bg-[#1EBE5D] h-10 text-xs font-bold shadow-none gap-1.5"
                            >
                              <a
                                href={getDirectWhatsappUrl(item, activeDur)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackConversion("booking")}
                              >
                                <MessageCircle className="h-4 w-4" />
                                WhatsApp
                              </a>
                            </Button>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleBookClick(item, activeDur)}
                              className="flex-1 h-10 border-gold-500 text-gold-800 hover:bg-gold-100 text-xs font-bold gap-1.5"
                            >
                              <Calendar className="h-3.5 w-3.5" />
                              {locale === "vi" ? "Đặt lịch" : "Book Form"}
                            </Button>
                          </CardFooter>
                        </Card>
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Global Interactive Service Detail Drawer */}
      <ServiceDetailDrawer
        isOpen={drawerService !== null}
        onClose={() => setDrawerService(null)}
        service={drawerService}
        categoryName={drawerCategoryName}
        locale={locale}
        initialDuration={drawerService ? getActiveDuration(drawerService) : undefined}
        onBookNow={handleBookClick}
      />
    </section>
  );
}
