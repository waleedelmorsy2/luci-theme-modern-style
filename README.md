# Modern Style — LuCI Theme

A refreshed **Material-style** theme for OpenWrt LuCI with a persistent light/dark mode, a device overview promo card, and a cleaner, more accessible interface.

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

- Light and dark color schemes with a header toggle; the choice is saved in the browser and falls back to `prefers-color-scheme`.
- Additional `ModernStyleDark` / `ModernStyleLight` entries in the LuCI theme selector.
- Sticky device promo showing hostname, model, board, target, firmware, memory and kernel (read from `ubus`).
- Refreshed typography, rounded cards, softer shadows, focus rings and reduced-motion support.
- Horizontal top navigation with responsive dropdowns.

## Install

### OpenWrt buildroot

Copy this directory to `feeds/luci/themes/luci-theme-material`, then:

```sh
./scripts/feeds update luci
./scripts/feeds install luci-theme-material
make menuconfig   # Luci -> Themes -> luci-theme-material (Modern Style)
make
```

### Installed router (opkg/ipk)

```sh
opkg install luci-theme-material_*.ipk
```

Then select **Modern Style** under *System → System → LuCI → Theme*.

## Notes

- The package/directory name remains `luci-theme-material` to stay compatible with the OpenWrt build system; the displayed theme name is **Modern Style**.
- Assets are served from `/luci-static/material`.

## Credits

Based on [luci-theme-material](https://github.com/LuttyYang/luci-theme-material) by Lutty Yang and the LuCI team. Licensed under the Apache License 2.0.

Footer credit: [waleed-elmorsy](https://github.com/waleed-elmorsy).
