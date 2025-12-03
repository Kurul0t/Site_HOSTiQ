document.querySelectorAll('.menu-item').forEach(item => {
	const submenu = item.querySelector('.submenu');
	if (!submenu) return;

	let hideTimeout; // таймер, щоб уникнути миттєвого закриття

	function showMenu() {
		clearTimeout(hideTimeout);
		submenu.classList.add('show');
	}

	function hideMenu() {
		// невелика затримка, щоб можна було перейти мишкою на підменю
		hideTimeout = setTimeout(() => {
			submenu.classList.remove('show');
		}, 200);
	}

	// коли наводимо на пункт або на підменю — показуємо
	item.addEventListener('mouseenter', showMenu);
	submenu.addEventListener('mouseenter', showMenu);

	// коли мишка виходить і з пункту, і з підменю — ховаємо
	item.addEventListener('mouseleave', hideMenu);
	submenu.addEventListener('mouseleave', hideMenu);
});