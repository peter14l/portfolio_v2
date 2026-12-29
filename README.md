# Scroll-Triggered 3D Developer Portfolio

Dark-mode, scroll-triggered 3D developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **React Three Fiber + Drei**, **GSAP ScrollTrigger**, and **Lenis**.

---

## Asset Pipeline (`/public/assets/`)

All 3D models are registered in [`public/assets/manifest.json`](public/assets/manifest.json) and loaded via `GLTFLoader` + `DRACOLoader` (with `MeshoptDecoder` and procedural geometry fallbacks) in [`src/lib/assets.ts`](src/lib/assets.ts).

| Slot ID | File in `public/assets/` | Named Sub-Groups |
| :--- | :--- | :--- |
| `hero` | `minimalist_laptop_rig.glb` | `lid_display`, `keyboard_deck`, `thermal_assembly`, `storage_bay`, `mainboard_pcb` |
| `pcb` | `custom_pcb_die_rig.glb` | `substrate_base`, `smd_components`, `bus_traces`, `die_core` |
| `switch` | `switch_keycap_rig.glb` | `keycap_shell`, `stem_cross`, `upper_housing`, `coil_spring`, `bottom_housing` |
| `project_01` | `project_slot_01_mobile_stack.glb` | `device_frame`, `ui_layer_01`, `ui_layer_02`, `node_ring` |
| `project_02` | `project_slot_02_viewport_monolith.glb` | `viewport_frame`, `tab_back`, `tab_mid`, `tab_front` |
| `project_03` | `project_slot_03_crypto_core.glb` | `outer_cage`, `ring_a`, `ring_b`, `inner_core` |
| `satellite` | `orbital_satellite_rig.glb` | `bus_body`, `solar_wings_left`, `solar_wings_right`, `dish_array`, `beacon_emitter` |
| `nfc_card` | `nfc_desk_card_rig.glb` | `card_body`, `card_back` |

To swap a `.glb` file:
1. Drop your updated `.glb` into `public/assets/`.
2. If the filename changed, update the corresponding `file` path in `public/assets/manifest.json`.
3. Keep the named sub-groups listed above intact so scroll-driven animations attach automatically.

---

## Swapping `PROJECT_SLOT_01–03` with Real GitHub Repos

All project metadata lives in [`src/data/projects.ts`](src/data/projects.ts). Replace `title`, `subtitle`, `summary`, `stack`, `metrics`, `githubUrl`, `liveUrl`, and `badge` for `project_01`, `project_02`, and `project_03`. Setting `githubUrl` or `liveUrl` to a valid URL automatically activates the corresponding button in the UI.

Personal identity, bio specs, email, and social links live in [`src/data/profile.ts`](src/data/profile.ts).

---

## Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
