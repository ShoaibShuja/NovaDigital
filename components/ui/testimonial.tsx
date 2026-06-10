"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type TestimonialData = {
  id?: React.Key;
  avatar?: string;
  name?: string;
  role?: string;
  quote?: string;
  accent?: string;
  render?: (ctx: { active: boolean; index: number }) => React.ReactNode;
};

export type TestimonialCarouselProps = {
  items: TestimonialData[];
  variant?: "card" | "minimal";
  loop?: boolean;
  autoplay?: boolean;
  autoplayMs?: number;
  showArrows?: boolean;
  showDots?: boolean;
  allowKeyboard?: boolean;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
  contentClassName?: string;
  cardClassName?: string;
  avatarClassName?: string;
  nameClassName?: string;
  roleClassName?: string;
  quoteClassName?: string;
  ariaLabel?: string;
};

export function TestimonialCarousel({
  items,
  variant = "card",
  loop = true,
  autoplay = false,
  autoplayMs = 5000,
  showArrows = true,
  showDots = true,
  allowKeyboard = true,
  initialIndex = 0,
  onIndexChange,
  className,
  contentClassName,
  cardClassName,
  avatarClassName,
  nameClassName,
  roleClassName,
  quoteClassName,
  ariaLabel = "Testimonials",
}: TestimonialCarouselProps) {
  const count = items.length;
  const [index, setIndex] = React.useState(() =>
    Math.min(Math.max(initialIndex, 0), Math.max(count - 1, 0)),
  );
  const active = count > 0 ? ((index % count) + count) % count : 0;

  const setActive = React.useCallback(
    (next: number) => {
      setIndex(next);
      onIndexChange?.(next);
    },
    [onIndexChange],
  );

  const go = React.useCallback(
    (delta: number) => {
      if (count === 0) return;
      setIndex((current) => {
        const next = current + delta;
        const resolved = loop
          ? ((next % count) + count) % count
          : Math.min(Math.max(next, 0), count - 1);
        onIndexChange?.(resolved);
        return resolved;
      });
    },
    [count, loop, onIndexChange],
  );

  React.useEffect(() => {
    if (!autoplay || count <= 1) return;
    const id = window.setInterval(() => go(1), autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplay, autoplayMs, count, go]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!allowKeyboard) return;
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  if (count === 0) return null;

  return (
    <section
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-white/60 p-6 shadow-sm ring-1 ring-zinc-200 backdrop-blur dark:bg-zinc-900/40 dark:ring-zinc-800",
        className,
      )}
      onKeyDown={onKeyDown}
    >
      {showArrows && count > 1 ? (
        <>
          <CarouselButton label="Previous testimonial" side="left" onClick={() => go(-1)}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </CarouselButton>
          <CarouselButton label="Next testimonial" side="right" onClick={() => go(1)}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </CarouselButton>
        </>
      ) : null}

      <div className={cn("relative mx-auto max-w-3xl", contentClassName)}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={items[active].id ?? active}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="grid place-items-center"
            role="group"
            aria-label={`${active + 1} of ${count}`}
            aria-roledescription="slide"
          >
            {typeof items[active].render === "function" ? (
              items[active].render({ active: true, index: active })
            ) : (
              <DefaultCard
                item={items[active]}
                variant={variant}
                className={cardClassName}
                avatarClassName={avatarClassName}
                nameClassName={nameClassName}
                roleClassName={roleClassName}
                quoteClassName={quoteClassName}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {showDots && count > 1 ? (
        <div className="mb-6 flex items-center justify-center gap-2">
          {items.map((item, itemIndex) => (
            <button
              key={item.id ?? item.name ?? itemIndex}
              type="button"
              aria-label={`Go to testimonial ${itemIndex + 1}`}
              aria-current={itemIndex === active ? "true" : undefined}
              onClick={() => setActive(itemIndex)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                itemIndex === active
                  ? "w-6 bg-[var(--mint)]"
                  : "w-1.5 bg-zinc-600 hover:bg-zinc-400",
              )}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function CarouselButton({
  children,
  label,
  side,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[var(--line-bright)] bg-[var(--ink)]/90 text-[var(--mint)] transition hover:border-[var(--mint)] hover:bg-[var(--mint)] hover:text-[var(--ink)] max-sm:top-auto max-sm:bottom-4 max-sm:translate-y-0",
        side === "left" ? "left-4" : "right-4",
      )}
    >
      {children}
    </button>
  );
}

function DefaultCard({
  item,
  variant,
  className,
  avatarClassName,
  nameClassName,
  roleClassName,
  quoteClassName,
}: {
  item: TestimonialData;
  variant: "card" | "minimal";
  className?: string;
  avatarClassName?: string;
  nameClassName?: string;
  roleClassName?: string;
  quoteClassName?: string;
}) {
  const accent = item.accent ?? "#3b82f6";
  const ring = { boxShadow: `0 0 0 3px ${accent}22` };

  return (
    <article
      className={cn(
        "grid place-items-center text-center",
        variant === "card" && "px-4 py-3",
        className,
      )}
    >
      {item.avatar || item.name ? (
        <div className="relative mb-5">
          {item.avatar ? (
            // This stays reusable without requiring Next.js remote image configuration.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.avatar}
              alt={item.name ?? "Testimonial author"}
              className={cn("h-16 w-16 rounded-full object-cover", avatarClassName)}
              style={ring}
              loading="lazy"
            />
          ) : (
            <div
              className={cn(
                "grid h-16 w-16 place-items-center rounded-full bg-zinc-800 text-zinc-300",
                avatarClassName,
              )}
              style={ring}
            >
              <span className="text-lg font-semibold">{item.name?.[0] ?? "?"}</span>
            </div>
          )}
          <span
            className="absolute -left-2 -top-2 grid h-7 w-7 place-items-center rounded-full text-lg text-[var(--ink)] shadow-sm"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          >
            &quot;
          </span>
        </div>
      ) : null}

      {item.name ? (
        <h3 className={cn("text-xl font-semibold tracking-tight", nameClassName)}>{item.name}</h3>
      ) : null}
      {item.role ? (
        <p
          className={cn("mb-5 text-xs font-semibold uppercase tracking-wider", roleClassName)}
          style={{ color: accent }}
        >
          {item.role}
        </p>
      ) : null}
      {item.quote ? (
        <p className={cn("max-w-2xl text-balance text-sm leading-7 text-zinc-300", quoteClassName)}>
          {item.quote}
        </p>
      ) : null}
    </article>
  );
}
