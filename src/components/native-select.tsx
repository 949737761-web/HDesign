import * as React from "react"
import { cn } from "../lib/cn"

export const NativeSelect = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...props }, ref) => <div className="hd-native-select"><select ref={ref} className={cn("hd-native-select-field", className)} {...props} /></div>)
NativeSelect.displayName = "NativeSelect"
export const NativeSelectOption = (props: React.OptionHTMLAttributes<HTMLOptionElement>) => <option {...props} />
