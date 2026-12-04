import { expect, it } from "vitest"
import { componentSourceFromPath } from "./component-source"

it("keeps implementation selection under both local and Pages basenames", () => {
  expect(componentSourceFromPath("/HDesign/docs/components/aria/dialog")).toBe("aria")
  expect(componentSourceFromPath("/docs/components/radix/dialog")).toBe("radix")
  expect(componentSourceFromPath("/docs/components/base/dialog")).toBe("base")
  expect(componentSourceFromPath("/HDesign/docs/ai-elements/radix/tool")).toBe("radix")
  expect(componentSourceFromPath("/docs/ai-elements/aria/prompt-input")).toBe("aria")
})
