// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"


import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../../ui/input-group"
import { IconPlaceholder } from "../../../../icon-placeholder"

export function SocialLinks() {
  const [error, setError] = React.useState<{ field: string; message: string } | null>(null)
  const invalid = (field: string, message: string) => { setError({ field, message }); document.getElementById(field)?.focus() }

  const [saved, setSaved] = React.useState({ spotify: "spotify.com/artist/3j...2k", instagram: "@julianduryea_music", soundcloud: "", website: "" })
  const [draft, setDraft] = React.useState(saved)
  const [notice, setNotice] = React.useState("")
  const change = (key: keyof typeof draft, value: string) => { setDraft((current) => ({ ...current, [key]: value })); setError(null); setNotice("") }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(null); setNotice("")
    const next = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()])) as typeof draft
    for (const [key, id] of [["spotify", "spotify-url"], ["soundcloud", "soundcloud-url"], ["website", "website-url"]] as const) {
      if (!next[key]) continue
      try { const parsed = new URL(/^[a-z][a-z0-9+.-]*:/i.test(next[key]) ? next[key] : "https://" + next[key]); if (!["https:", "http:"].includes(parsed.protocol) || !parsed.hostname.includes(".") || parsed.username || parsed.password) throw new Error() }
      catch { return invalid(id, "请输入有效的 HTTP 或 HTTPS 链接。") }
    }
    if (next.instagram && !/^@?[a-zA-Z0-9._]{1,30}$/.test(next.instagram)) return invalid("instagram-handle", "请输入最多 30 位的用户名，仅支持字母、数字、点和下划线。")
    setSaved(next); setDraft(next); setNotice("社交链接已保存到当前演示。放弃修改将恢复这次保存的内容。")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>社交链接</CardTitle>
      </CardHeader>
      <CardContent><form id="social-form" noValidate onSubmit={handleSubmit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="spotify-url">Spotify 艺人链接</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="CirclePlusIcon"
                  tabler="IconCirclePlus"
                  hugeicons="PlusSignCircleIcon"
                  phosphor="PlusCircleIcon"
                  remixicon="RiAddCircleLine"
                />
              </InputGroupAddon>
              <InputGroupInput
                id="spotify-url"
                 value={draft.spotify} maxLength={500} onChange={(event) => change("spotify", event.target.value)} aria-invalid={error?.field === "spotify-url"} aria-describedby={error?.field === "spotify-url" ? "social-form-error" : undefined}
              />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="instagram-handle">Instagram 用户名</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="CameraIcon"
                  tabler="IconCamera"
                  hugeicons="Camera01Icon"
                  phosphor="CameraIcon"
                  remixicon="RiCameraLine"
                />
              </InputGroupAddon>
              <InputGroupInput
                id="instagram-handle"
                 value={draft.instagram} maxLength={500} onChange={(event) => change("instagram", event.target.value)} aria-invalid={error?.field === "instagram-handle"} aria-describedby={error?.field === "instagram-handle" ? "social-form-error" : undefined}
              />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="soundcloud-url">SoundCloud 链接</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="CloudIcon"
                  tabler="IconCloud"
                  hugeicons="CloudUploadIcon"
                  phosphor="CloudIcon"
                  remixicon="RiCloudLine"
                />
              </InputGroupAddon>
              <InputGroupInput
                id="soundcloud-url"
                placeholder="soundcloud.com/username" value={draft.soundcloud} maxLength={500} onChange={(event) => change("soundcloud", event.target.value)} aria-invalid={error?.field === "soundcloud-url"} aria-describedby={error?.field === "soundcloud-url" ? "social-form-error" : undefined}
              />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="website-url">网站</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="GlobeIcon"
                  tabler="IconWorld"
                  hugeicons="Globe02Icon"
                  phosphor="GlobeIcon"
                  remixicon="RiGlobalLine"
                />
              </InputGroupAddon>
              <InputGroupInput
                id="website-url"
                placeholder="https://yoursite.com" value={draft.website} maxLength={500} onChange={(event) => change("website", event.target.value)} aria-invalid={error?.field === "website-url"} aria-describedby={error?.field === "website-url" ? "social-form-error" : undefined}
              />
            </InputGroup>
          </Field>
        </FieldGroup>
      {error && <p id="social-form-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error?.message}</p>}{notice && <p role="status" className="mt-3 text-sm text-muted-foreground">{notice}</p>}</form></CardContent>
      <CardFooter className="justify-end gap-2 style-sera:justify-center">
        <Button type="button" variant="secondary" className="style-sera:flex-1" onClick={() => { setDraft(saved); setError(null); setNotice("已恢复上次保存的链接。") }}>
          放弃
        </Button>
        <Button type="submit" form="social-form" className="style-sera:flex-1">保存更改</Button>
      </CardFooter>
    </Card>
  )
}
