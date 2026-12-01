import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const sliderVariants = cva("abc-slider", {
  variants: {
    size: {
      sm: "abc-slider-sm",
      md: "abc-slider-md",
      lg: "abc-slider-lg",
    },
  },
  defaultVariants: { size: "md" },
})

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    VariantProps<typeof sliderVariants> {
  showValue?: boolean
  formatValue?: (value: number) => React.ReactNode
}

export const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  ({ className, defaultValue, value, min = 0, max = 100, size, showValue = false, formatValue = String, ...props }, ref) => {
    const values = React.useMemo(
      () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]),
      [defaultValue, min, value],
    )

    return (
      <div className="abc-slider-field">
        <SliderPrimitive.Root
          ref={ref}
          className={cn(sliderVariants({ size }), className)}
          defaultValue={defaultValue}
          value={value}
          min={min}
          max={max}
          {...props}
        >
          <SliderPrimitive.Track className="abc-slider-track">
            <SliderPrimitive.Range className="abc-slider-range" />
          </SliderPrimitive.Track>
          {values.map((currentValue, index) => (
            <SliderPrimitive.Thumb
              key={index}
              className="abc-slider-thumb"
              aria-valuetext={String(formatValue(currentValue))}
            />
          ))}
        </SliderPrimitive.Root>
        {showValue ? <output className="abc-slider-value">{values.map(formatValue).join(" - ")}</output> : null}
      </div>
    )
  },
)
Slider.displayName = SliderPrimitive.Root.displayName

export { sliderVariants }
