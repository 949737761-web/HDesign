# HDesign × shadcn/ui

HDesign adopts the shadcn/ui source-ownership model. Components are copied into the consumer project, remain editable, and are described through a registry instead of being locked behind a runtime package.

## Upstream source

- Source repository: https://github.com/shadcn-ui/ui
- Snapshot: `main` at commit `b4a618b97e35f5dadf3a00d51f410c84a2567d4d`
- Local source mirror: `vendor/shadcn-ui`
- Upstream license: `vendor/shadcn-ui/LICENSE.md`

The mirror contains the upstream applications, registry implementations, templates, packages, skills, tests and CLI source. It is not bundled into the HDesign runtime JavaScript build, but it is included in the distributable package so consumers can inspect and copy the original source.

## Adaptation contract

1. Upstream component composition and registry conventions remain the implementation baseline.
2. HDesign replaces the visual layer with Figma-derived clinical tokens and interaction rules.
3. All icons are provided by `@tabler/icons-react` through `src/icons/index.tsx`.
4. `src/components` contains framework-level primitives; `src/medical` contains controlled healthcare workflows; `src/templates` is reserved for page-level clinical compositions.
5. Patient data, permissions, audit events, idempotency and financial precision remain business-layer contracts.

## Source distribution

Use the local Registry CLI to copy editable source into a consumer project:

```bash
node scripts/hdesign-ui.mjs add patient-summary charge-project-list --cwd ../clinic-console
```

The CLI recursively resolves `registryDependencies` and preserves the HDesign folder layout.

The complete upstream repository is available at `vendor/shadcn-ui`. A generated manifest at `registry/shadcn-upstream.json` indexes all 61 official `new-york-v4` core UI component files (excluding the registry's own `_registry.ts` metadata module). Each entry records external package dependencies and internal UI dependencies inferred from its imports. Copy individual components or all sources with:

```bash
node scripts/hdesign-ui.mjs upstream list
node scripts/hdesign-ui.mjs upstream add button table calendar --cwd ../clinic-console
node scripts/hdesign-ui.mjs upstream add all --cwd ../clinic-console
```

Copied upstream components retain their official behavior and Tailwind class structure. The HDesign CLI normalizes the repository-only `@/registry/new-york-v4/*` imports to consumer aliases (`@/components/ui/*`, `@/lib/*`, and `@/hooks/*`), copies the mobile hook when required, and adds the inferred packages to an existing `package.json`. Run `hdesign init` first when the consumer does not already have the standard `src` alias layout.
