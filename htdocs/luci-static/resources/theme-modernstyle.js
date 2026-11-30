'use strict';
'require baseclass';
'require ui';

return baseclass.extend({
	__init__() {
		this.storageKey = 'luci-modernstyle-theme';
		this.variantKey = 'luci-modernstyle-theme-variant';
		this.button = document.getElementById('theme-toggle');
		this.media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

		this.sync();

		if (this.button)
			this.button.addEventListener('click', ui.createHandlerFn(this, 'handleToggle'));

		if (this.media) {
			const onChange = ui.createHandlerFn(this, 'handleSystemChange');

			if (this.media.addEventListener)
				this.media.addEventListener('change', onChange);
			else if (this.media.addListener)
				this.media.addListener(onChange);
		}
	},

	preference() {
		try {
			return localStorage.getItem(this.storageKey);
		}
		catch (e) {
			return null;
		}
	},

	isDark() {
		return document.documentElement.getAttribute('data-darkmode') === 'true';
	},

	variant() {
		return document.documentElement.getAttribute('data-theme-variant') || 'auto';
	},

	sync() {
		if (!this.button)
			return;

		const dark = this.isDark();
		const label = _(dark ? 'Switch to light mode' : 'Switch to dark mode');

		this.button.setAttribute('aria-pressed', dark ? 'true' : 'false');
		this.button.setAttribute('aria-label', label);
		this.button.title = label;
	},

	handleToggle() {
		const dark = !this.isDark();

		document.documentElement.setAttribute('data-darkmode', dark ? 'true' : 'false');
		this.sync();

		try {
			localStorage.setItem(this.storageKey, dark ? 'dark' : 'light');
			localStorage.setItem(this.variantKey, this.variant());
		}
		catch (e) {}
	},

	handleSystemChange(ev) {
		if (this.preference())
			return;

		document.documentElement.setAttribute('data-darkmode', ev.matches ? 'true' : 'false');
		this.sync();
	}
});
