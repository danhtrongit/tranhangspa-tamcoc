"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { ServiceItem, Duration } from "@/data/services";
import { whatsappLink, site } from "@/data/site";
import { formatVnd, formatMinutes } from "@/lib/format";
import { trackConversion } from "@/lib/gtag";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";
import {
  Clock,
  Phone,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Calendar,
} from "lucide-react";

interface ServiceDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  service: ServiceItem | null;
  categoryName?: string;
  locale: Locale;
  initialDuration?: Duration;
  onBookNow?: (item: ServiceItem, duration?: Duration) => void;
}

export default function ServiceDetailDrawer({
  isOpen,
  onClose,
  service,
  categoryName,
  locale,
  initialDuration,
  onBookNow,
}: ServiceDetailDrawerProps) {
  const [isDesktop, setIsDesktop] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState<
    Duration | undefined
  >(initialDuration);

  // Detect desktop breakpoint
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Update selected duration when service changes
  useEffect(() => {
    if (service?.durations && service.durations.length > 0) {
      setSelectedDuration(initialDuration || service.durations[0]);
    } else {
      setSelectedDuration(undefined);
    }
  }, [service, initialDuration]);

  if (!service) return null;

  const title = service.name[locale];
  const desc = service.desc?.[locale];

  // Price calculation
  const currentPrice = selectedDuration
    ? formatVnd(selectedDuration.price)
    : service.flatPrice
      ? formatVnd(service.flatPrice)
      : service.priceRange
        ? `${formatVnd(service.priceRange[0])} – ${formatVnd(service.priceRange[1])}`
        : "";

  // WhatsApp click handler
  const handleWhatsappClick = () => {
    trackConversion("booking");
    let detailStr = title;
    if (selectedDuration) {
      detailStr += ` (${formatMinutes(selectedDuration.min, locale)} - ${formatVnd(selectedDuration.price)})`;
    } else if (service.flatPrice) {
      detailStr += ` (${formatVnd(service.flatPrice)})`;
    }
    const message =
      locale === "vi"
        ? `Xin chào Trần Hằng Spa! Tôi muốn đặt dịch vụ: ${detailStr}. Nhờ spa tư vấn và giữ chỗ giúp tôi nhé!`
        : `Hello Tran Hang Spa! I would like to book: ${detailStr}. Please let me know your available slots!`;

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  // Direct Booking Form handler
  const handleFormBooking = () => {
    trackConversion("booking");
    if (onBookNow) {
      onBookNow(service, selectedDuration);
    }
    onClose();
  };

  const contentNode = (
    <div className="flex flex-col gap-5 px-1 py-2">
      {/* Service Image (if available) */}
      {service.image && (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-line sm:h-52">
          <Image
            src={service.image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
            {service.signature && (
              <Badge variant="signature" className="bg-white/95 text-gold-800">
                <Sparkles className="mr-1 h-3 w-3 text-gold-500" />
                {locale === "vi" ? "Độc quyền Trần Hằng" : "Signature Ritual"}
              </Badge>
            )}
            {service.bestseller && (
              <Badge variant="bestseller">
                {locale === "vi" ? "Yêu thích nhất" : "Most Popular"}
              </Badge>
            )}
          </div>
        </div>
      )}

      {/* Badges if no image */}
      {!service.image && (service.signature || service.bestseller) && (
        <div className="flex flex-wrap gap-2">
          {service.signature && (
            <Badge variant="signature">
              <Sparkles className="mr-1 h-3 w-3 text-gold-500" />
              {locale === "vi" ? "Độc quyền Trần Hằng" : "Signature Ritual"}
            </Badge>
          )}
          {service.bestseller && (
            <Badge variant="bestseller">
              {locale === "vi" ? "Yêu thích nhất" : "Most Popular"}
            </Badge>
          )}
        </div>
      )}

      {/* Description */}
      {desc && (
        <p className="text-sm leading-relaxed text-charcoal/90 sm:text-base">
          {desc}
        </p>
      )}

      {/* Duration Selection (if multiple durations available) */}
      {service.durations && service.durations.length > 0 && (
        <div className="space-y-2.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            <Clock className="h-3.5 w-3.5 text-gold-600" />
            {locale === "vi"
              ? "Chọn thời lượng liệu trình:"
              : "Select Treatment Duration:"}
          </label>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {service.durations.map((d) => {
              const active = selectedDuration?.min === d.min;
              return (
                <button
                  key={d.min}
                  type="button"
                  onClick={() => setSelectedDuration(d)}
                  className={`flex flex-col items-center justify-center rounded-2xl border p-2.5 transition-all text-center ${
                    active
                      ? "border-gold-600 bg-gold-600 text-white shadow-md scale-[1.02]"
                      : "border-line bg-white text-ink hover:border-gold-400 hover:bg-gold-50/50"
                  }`}
                >
                  <span className="text-xs font-bold sm:text-sm">
                    {formatMinutes(d.min, locale)}
                  </span>
                  <span
                    className={`text-[11px] font-medium mt-0.5 ${
                      active ? "text-white/90" : "text-gold-700"
                    }`}
                  >
                    {formatVnd(d.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price highlight card */}
      <div className="flex items-center justify-between rounded-2xl border border-line bg-white/80 p-4 shadow-sm">
        <div>
          <span className="text-xs text-muted">
            {locale === "vi" ? "Chi phí trọn gói" : "Total Estimated Price"}
          </span>
          <div className="text-2xl font-serif font-bold text-gold-700">
            {currentPrice}
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>
            {locale === "vi" ? "Không phí ẩn" : "No hidden charges"}
          </span>
        </div>
      </div>

      {/* Action CTA buttons */}
      <div className="flex flex-col gap-2.5 pt-2">
        <Button
          onClick={handleWhatsappClick}
          className="w-full bg-[#25D366] text-white hover:bg-[#1EBE5D] h-12 text-sm sm:text-base font-semibold shadow-md gap-2"
        >
          <MessageCircle className="h-5 w-5" />
          {locale === "vi"
            ? "Đặt lịch qua WhatsApp (Nhanh nhất)"
            : "Book instantly via WhatsApp"}
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            onClick={handleFormBooking}
            className="h-11 border-gold-500 text-gold-800 hover:bg-gold-100 gap-1.5 text-xs sm:text-sm"
          >
            <Calendar className="h-4 w-4" />
            {locale === "vi" ? "Đặt qua Form" : "Book via Form"}
          </Button>

          <Button
            variant="ghost"
            asChild
            className="h-11 ring-1 ring-line text-ink hover:bg-white gap-1.5 text-xs sm:text-sm"
          >
            <a href={site.tel}>
              <Phone className="h-4 w-4 text-gold-600" />
              {locale === "vi" ? "Gọi Hotline" : "Call Spa"}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            {categoryName && (
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                {categoryName}
              </span>
            )}
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription className="sr-only">
              {title} details and booking
            </DialogDescription>
          </DialogHeader>
          {contentNode}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent>
        <DrawerHeader className="text-left pb-1">
          {categoryName && (
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
              {categoryName}
            </span>
          )}
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription className="sr-only">
            {title} details and booking
          </DrawerDescription>
        </DrawerHeader>
        <div className="overflow-y-auto max-h-[75vh] px-5 pb-6">
          {contentNode}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
