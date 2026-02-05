import Image from "next/image"
import Link from "next/link"
import { ChevronRight, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { businessInfo } from "@/lib/data/business-info"

// =============================================================================
// CONFIGURATION - Edit these variables to customize the hero
// =============================================================================

/** Hero height: "large" | "medium" | "small" */
const size: "large" | "medium" | "small" = "large"

/** Hero content - edit these values directly */
const heroContent = {
  logoImage: "/uploads/matcot_wave.png",
  logoAlt: "Matcot Wave - Your Physiotherapy Assistant",
  title: "Your Journey to Pain-Free Movement Starts Here",
  description:
    "Expert physiotherapy care combining advanced techniques with personalized treatment plans. Get back to doing what you love.",
  ctaText: "Book Your Assessment",
  ctaUrl: businessInfo.bookingUrl || "/contact",
  secondaryCtaText: "Learn More",
  secondaryCtaUrl: "/services",
  backgroundImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80",
  backgroundImageAlt: "Modern physiotherapy clinic with treatment equipment",
}

// =============================================================================
// SIZE CLASSES
// =============================================================================

const sizeClasses = {
  large: "min-h-[600px] md:min-h-[700px] lg:min-h-[800px]",
  medium: "min-h-[500px] md:min-h-[600px]",
  small: "min-h-[400px] md:min-h-[500px]",
}

// =============================================================================
// PROPS INTERFACE (for dynamic pages)
// =============================================================================

export interface HeroPhysiotherapyProps {
  /** Override logo image URL */
  logoImage?: string
  /** Override logo alt text */
  logoAlt?: string
  /** Override main headline */
  title?: string
  /** Override description text */
  description?: string
  /** Override background image URL */
  backgroundImage?: string
  /** Override alt text for background image */
  backgroundImageAlt?: string
  /** Override primary CTA button text */
  ctaText?: string
  /** Override primary CTA button URL */
  ctaUrl?: string
  /** Override secondary CTA button text */
  secondaryCtaText?: string
  /** Override secondary CTA button URL */
  secondaryCtaUrl?: string
  /** Override hero size */
  size?: "large" | "medium" | "small"
  /** Additional CSS classes */
  className?: string
}

// =============================================================================
// COMPONENT
// =============================================================================

/**
 * Physiotherapy hero section with logo, headline, and dual CTAs.
 *
 * Features:
 * - Prominent logo display
 * - Clean, professional layout
 * - Background image with overlay
 * - Primary and secondary call-to-action buttons
 * - Fully responsive design
 *
 * @example
 * // Default usage (uses variables defined above)
 * <HeroPhysiotherapy />
 *
 * @example
 * // Override for dynamic page
 * <HeroPhysiotherapy
 *   title="Specialized Sports Injury Recovery"
 *   size="medium"
 * />
 */
export function HeroPhysiotherapy(props: HeroPhysiotherapyProps = {}) {
  // Use props if provided, otherwise fall back to variables
  const displayLogoImage = props.logoImage ?? heroContent.logoImage
  const displayLogoAlt = props.logoAlt ?? heroContent.logoAlt
  const displayTitle = props.title ?? heroContent.title
  const displayDescription = props.description ?? heroContent.description
  const displayImage = props.backgroundImage ?? heroContent.backgroundImage
  const displayImageAlt = props.backgroundImageAlt ?? heroContent.backgroundImageAlt
  const displayCtaText = props.ctaText ?? heroContent.ctaText
  const displayCtaUrl = props.ctaUrl ?? heroContent.ctaUrl
  const displaySecondaryCtaText = props.secondaryCtaText ?? heroContent.secondaryCtaText
  const displaySecondaryCtaUrl = props.secondaryCtaUrl ?? heroContent.secondaryCtaUrl
  const displaySize = props.size ?? size

  return (
    <section className={cn("relative w-full overflow-hidden", sizeClasses[displaySize], props.className)}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={displayImage}
          alt={displayImageAlt}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Gradient Overlay - stronger on mobile, lighter on desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/70" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex max-w-3xl flex-col gap-8">
          {/* Logo */}
          <div className="flex items-center">
            <div className="relative h-24 w-24 md:h-32 md:w-32">
              <Image
                src={displayLogoImage}
                alt={displayLogoAlt}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl font-bold leading-tight text-balance text-foreground md:text-5xl lg:text-6xl">
            {displayTitle}
          </h1>

          {/* Description */}
          <p className="text-lg text-pretty text-muted-foreground md:text-xl lg:text-2xl">
            {displayDescription}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* Primary CTA */}
            {displayCtaText && displayCtaUrl && (
              <Link
                href={displayCtaUrl}
                className="group relative flex min-h-12 items-center justify-center rounded-lg bg-primary px-8 py-4 font-semibold text-white transition-all duration-200 ease-in-out hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="flex items-center gap-x-2">
                  {displayCtaText}
                  <span className="relative inline-block h-4 w-4">
                    <ChevronRight
                      className="absolute left-0 top-0 h-4 w-4 transition-[transform,opacity] duration-200 group-hover:translate-x-1 group-hover:opacity-0"
                      aria-hidden="true"
                    />
                    <ArrowRight
                      className="absolute left-0 top-0 h-4 w-4 -translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            )}

            {/* Secondary CTA */}
            {displaySecondaryCtaText && displaySecondaryCtaUrl && (
              <Link
                href={displaySecondaryCtaUrl}
                className="group flex min-h-12 items-center justify-center rounded-lg border-2 border-primary bg-transparent px-8 py-4 font-semibold text-primary transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="flex items-center gap-x-2">
                  {displaySecondaryCtaText}
                  <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
