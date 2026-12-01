// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "../ui/marker"
import { Spinner } from "../ui/spinner"

export function MarkerStatusDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Compacting conversation</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Running tests</MarkerContent>
      </Marker>
    </div>
  )
}
