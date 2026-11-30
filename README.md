# Modern Style — LuCI Theme

A refreshed, modern theme for OpenWrt LuCI, inspired by Material Design, with a persistent light/dark mode, a device overview promo card, and a cleaner, more accessible interface.

## Screenshots

### Overview — light

![Modern Style overview in light mode](docs/preview-light.png)

### Overview — dark

![Modern Style overview in dark mode](docs/preview-dark.png)

### Navigation dropdown — light

![Modern Style navigation dropdown in light mode](docs/preview-menu-light.png)

### Navigation dropdown — dark

![Modern Style navigation dropdown in dark mode](docs/preview-menu-dark.png)

### Login — light

![Modern Style login page in light mode](docs/preview-login-light.png)

### Login — dark

![Modern Style login page in dark mode](docs/preview-login-dark.png)

## Features

- Light and dark color schemes with a header toggle. A manual toggle is remembered for the selected theme variant and otherwise falls back to `prefers-color-scheme`.
- Three entries in the LuCI theme selector: `ModernStyle` (follows the system/browser preference), `ModernStyleDark` (defaults to dark) and `ModernStyleLight` (defaults to light).
- Sticky device promo showing hostname, model, board, target, firmware, memory and kernel (read from `ubus`).
- Refreshed typography, rounded cards, softer shadows, focus rings and reduced-motion support.
- Horizontal top navigation with responsive dropdowns.

## Install

### OpenWrt buildroot

Copy this directory to `feeds/luci/themes/luci-theme-modern-style`, then:

```sh
./scripts/feeds update luci
./scripts/feeds install luci-theme-modern-style
make menuconfig   # Luci -> Themes -> luci-theme-modern-style (Modern Style)
make
```

### Installed router (opkg/ipk)

```sh
opkg install luci-theme-modern-style_*.ipk
```

Then select **ModernStyle** (or `ModernStyleDark` / `ModernStyleLight`) under *System → System → Language and Style → Design*.

## Notes

- The package/directory name is `luci-theme-modern-style`. The entries in the Design selector are `ModernStyle`, `ModernStyleDark` and `ModernStyleLight`.
- Assets are served from `/luci-static/modernstyle`. The `/luci-static/modernstyle-dark` and `/luci-static/modernstyle-light` paths are symlinks to the same directory, which lets the header template detect the selected variant.
- The header toggle stores its preference per theme variant. Changing the variant in LuCI resets that preference; `ModernStyle` otherwise follows the browser/system setting until you toggle.
- The Makefile pins `LUCI_NAME=luci-theme-modern-style`, so the package name stays stable even if the checkout directory is renamed.
- Upgrading from the old `luci-theme-material` based release is handled by `uci-defaults`: the existing `ModernStyle*` entries and the active media path are migrated to the new `modernstyle` paths. Remove the old package first, then install this one, so the old `postrm` cannot delete the new theme registrations; if both were installed temporarily, re-run `/etc/uci-defaults/30_luci-theme-modern-style` after removing the old package.

## Credits

Based on [luci-theme-material](https://github.com/LuttyYang/luci-theme-material) by Lutty Yang and the LuCI team. Licensed under the Apache License 2.0.

Footer credit: [waleedelmorsy2](https://github.com/waleedelmorsy2).
