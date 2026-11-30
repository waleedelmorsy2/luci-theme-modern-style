'use strict';
'require baseclass';
'require ui';

return baseclass.extend({
	__init__() {
		ui.menu.load().then((tree) => this.render(tree));
	},

	render(tree) {
		let node = tree;
		let url = '';

		this.renderModeMenu(node);

		if (L.env.dispatchpath.length >= 3) {
			for (var i = 0; i < 3 && node; i++) {
				node = node.children[L.env.dispatchpath[i]];
				url = url + (url ? '/' : '') + L.env.dispatchpath[i];
			}

			if (node)
				this.renderTabMenu(node, url);
		}

		const showSide = document.querySelector('.showSide');
		if (showSide)
			showSide.addEventListener('click', ui.createHandlerFn(this, 'handleMenuToggle'));

		document.addEventListener('click', ui.createHandlerFn(this, 'handleDocumentClick'));
		window.addEventListener('resize', ui.createHandlerFn(this, 'handleViewportResize'));

		const loading = document.querySelector('.main > .loading');
		if (loading) {
			loading.style.opacity = '0';
			loading.style.visibility = 'hidden';
		}
	},

	handleMenuExpand(ev) {
		const a = ev.currentTarget || ev.target;
		const li = a.parentNode;
		const ul = a.nextElementSibling;
		const open = !li.classList.contains('open');

		/* close any other open dropdown first */
		document.querySelectorAll('#mainmenu .slide.open').forEach((other) => {
			if (other !== li)
				other.classList.remove('open');
		});

		if (ul) {
			li.classList.toggle('open', open);

			if (open) {
				/* flip the dropdown to the right edge if it would overflow */
				li.classList.remove('align-right');
				if (ul.getBoundingClientRect().right > window.innerWidth - 8)
					li.classList.add('align-right');
			}
		}

		a.blur();
		ev.preventDefault();
		ev.stopPropagation();
	},

	handleMenuToggle(ev) {
		document.body.classList.toggle('menu-open');

		if (ev) {
			ev.preventDefault();
			ev.stopPropagation();
		}
	},

	handleDocumentClick(ev) {
		const mainmenu = document.getElementById('mainmenu');

		if (mainmenu && mainmenu.contains(ev.target))
			return;

		this.closeMenus();
		document.body.classList.remove('menu-open');
	},

	handleViewportResize() {
		if (window.innerWidth > 1152)
			document.body.classList.remove('menu-open');
	},

	closeMenus() {
		document.querySelectorAll('#mainmenu .slide.open').forEach((li) => {
			li.classList.remove('open');
		});
	},

	renderMainMenu(tree, url, level) {
		const l = (level || 0) + 1;
		const ul = E('ul', { 'class': level ? 'slide-menu' : 'nav' });
		const children = ui.menu.getChildren(tree);

		if (children.length == 0 || l > 2)
			return E([]);

		children.forEach(child => {
			const submenu = this.renderMainMenu(child, url + '/' + child.name, l);
			const isActive = (L.env.dispatchpath[l] == child.name);
			const hasChildren = submenu.children.length;

			ul.appendChild(E('li', { 'class': (hasChildren ? 'slide' + (isActive ? ' active' : '') : (isActive ? ' active' : ''))}, [
				E('a', {
					'href': hasChildren ? '#' : L.url(url, child.name),
					'class': hasChildren ? 'menu' + (isActive ? ' active' : '') : '',
					'click': hasChildren ? ui.createHandlerFn(this, 'handleMenuExpand') : '',
					'data-title': hasChildren ? '' : _(child.title),
				}, [
					_(child.title)
				]),
				submenu
			]));
		});

		if (l == 1) {
			var container = document.querySelector('#mainmenu');

			container.appendChild(ul);
			container.style.display = '';
		}

		return ul;
	},

	renderModeMenu(tree) {
		const ul = document.querySelector('#modemenu');
		const children = ui.menu.getChildren(tree);

		children.forEach((child, index) => {
			const isActive = L.env.requestpath.length
				? child.name === L.env.requestpath[0]
				: index === 0;

			ul.appendChild(E('li', {}, [
				E('a', {
					'href': L.url(child.name),
					'class': isActive ? 'active' : ''
				}, [ _(child.title) ])
			]));

			if (isActive)
				this.renderMainMenu(child, child.name);

			if (index > 0 && index < children.length)
				ul.appendChild(E('li', {'class': 'divider'}, [E('span')]))
		});

		if (children.length > 1)
			ul.parentElement.style.display = '';
	},

	renderTabMenu(tree, url, level) {
		const container = document.querySelector('#tabmenu');
		const l = (level || 0) + 1;
		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		let activeNode = null;

		if (children.length == 0)
			return E([]);

		children.forEach(child => {
			const isActive = (L.env.dispatchpath[l + 2] == child.name);
			const activeClass = isActive ? ' active' : '';
			const className = 'tabmenu-item-%s %s'.format(child.name, activeClass);

			ul.appendChild(E('li', { 'class': className }, [
				E('a', { 'href': L.url(url, child.name) }, [
					_(child.title)
				])
			]));

			if (isActive)
				activeNode = child;
		})

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode)
			container.appendChild(this.renderTabMenu(activeNode, url + '/' + activeNode.name, l));

		return ul;
	}
});
