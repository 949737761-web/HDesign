import * as React from "react"
type Props = React.ComponentProps<"img"> & { fill?: boolean; priority?: boolean; unoptimized?: boolean }
export default function Image({ fill, priority, unoptimized: _u, style, ...props }: Props) { return <img {...props} loading={priority ? "eager" : props.loading ?? "lazy"} style={fill ? { position: "absolute", width: "100%", height: "100%", inset: 0, ...style } : style} /> }
