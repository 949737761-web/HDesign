import { expect, it } from "vitest"
import { markdownTableCells } from "./doc-markdown"

it("preserves API type unions and empty table cells", () => {
  expect(markdownTableCells('| `variant` | `"default" \\| "destructive"` | - | Tone |')).toEqual(['`variant`', '`"default" | "destructive"`', '-', 'Tone'])
  expect(markdownTableCells('| property | | - |')).toEqual(['property', '', '-'])
})
