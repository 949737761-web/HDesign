import * as React from "react"
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Button } from "./button"

export type CarouselApi = UseEmblaCarouselType[1]
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugin = Parameters<typeof useEmblaCarousel>[1]

interface CarouselContextValue {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: CarouselApi
  orientation: "horizontal" | "vertical"
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  selectedIndex: number
  slideCount: number
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

export function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) throw new Error("useCarousel must be used within Carousel")
  return context
}

export interface CarouselProps extends React.ComponentProps<"div"> {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

export function Carousel({ orientation = "horizontal", opts, plugins, setApi, className, children, ...props }: CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel({ ...opts, axis: orientation === "horizontal" ? "x" : "y" }, plugins)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [slideCount, setSlideCount] = React.useState(0)

  const onSelect = React.useCallback((instance: NonNullable<CarouselApi>) => {
    setCanScrollPrev(instance.canScrollPrev())
    setCanScrollNext(instance.canScrollNext())
    setSelectedIndex(instance.selectedScrollSnap())
    setSlideCount(instance.scrollSnapList().length)
  }, [])

  React.useEffect(() => {
    if (!api) return
    setApi?.(api)
    onSelect(api)
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => { api.off("select", onSelect); api.off("reInit", onSelect) }
  }, [api, onSelect, setApi])

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api])
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const previousKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp"
    const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown"
    if (event.key === previousKey) { event.preventDefault(); scrollPrev() }
    if (event.key === nextKey) { event.preventDefault(); scrollNext() }
  }

  return <CarouselContext.Provider value={{ carouselRef, api, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext, selectedIndex, slideCount }}><div className={cn("abc-carousel", className)} role="region" aria-roledescription="carousel" onKeyDownCapture={handleKeyDown} {...props}>{children}</div></CarouselContext.Provider>
}

export function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()
  return <div ref={carouselRef} className="abc-carousel-viewport"><div className={cn("abc-carousel-content", orientation === "vertical" && "abc-carousel-content-vertical", className)} {...props} /></div>
}

export function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="group" aria-roledescription="slide" className={cn("abc-carousel-item", className)} {...props} />
}

export function CarouselPrevious({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { scrollPrev, canScrollPrev } = useCarousel()
  return <Button type="button" variant="outline" size="icon" className={cn("abc-carousel-previous", className)} disabled={!canScrollPrev} onClick={scrollPrev} aria-label="上一项" {...props}><HDesignIcon name="chevron-left" /></Button>
}

export function CarouselNext({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { scrollNext, canScrollNext } = useCarousel()
  return <Button type="button" variant="outline" size="icon" className={cn("abc-carousel-next", className)} disabled={!canScrollNext} onClick={scrollNext} aria-label="下一项" {...props}><HDesignIcon name="chevron-right" /></Button>
}

export function CarouselIndicators({ className, ...props }: React.ComponentProps<"div">) {
  const { api, selectedIndex, slideCount } = useCarousel()
  return <div className={cn("abc-carousel-indicators", className)} aria-label={`第 ${selectedIndex + 1} 项，共 ${slideCount} 项`} {...props}>{Array.from({ length: slideCount }, (_, index) => <button key={index} type="button" className={index === selectedIndex ? "is-active" : undefined} onClick={() => api?.scrollTo(index)} aria-label={`转到第 ${index + 1} 项`} aria-current={index === selectedIndex ? "true" : undefined} />)}</div>
}
