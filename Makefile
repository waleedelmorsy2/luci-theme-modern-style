#
# Copyright (C) 2008-2014 The LuCI Team <luci@lists.subsignal.org>
#
# This is free software, licensed under the Apache License, Version 2.0 .
#

include $(TOPDIR)/rules.mk

# Keep the package name stable even if the checkout directory is renamed.
LUCI_NAME:=luci-theme-modern-style

LUCI_TITLE:=Modern Style
LUCI_DEPENDS:=+luci-base

PKG_LICENSE:=Apache-2.0
LUCI_URL:=https://github.com/waleedelmorsy2/luci-theme-modern-style

define Package/luci-theme-modern-style/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	uci -q delete luci.themes.ModernStyle
	uci -q delete luci.themes.ModernStyleDark
	uci -q delete luci.themes.ModernStyleLight
	uci commit luci
}
endef

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
