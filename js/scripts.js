// init page animations
const loadPage = () => {
	const cta = document.querySelector('.hero-cta')
	const typeDate = document.querySelector('.type-treatment .date')
	const typeTitle = document.querySelector('.type-treatment .title')

	const sec1 = document.querySelector('#hero-section')
	const sec2 = document.querySelector('#carousel-section')
	const sec3 = document.querySelector('#specs-section')

	const secAll = [sec1, sec2, cta, typeDate, typeTitle, sec3]

	secAll.forEach((sec, i) => {
		setTimeout(() => {
			sec.classList.add('show')
		}, i * 500)
	})
}
// scroll watcher
const watchScroll = () => {
	const sections = document.querySelectorAll('#features-section .row')

	const observer = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach((entry) => {
				console.log(entries)
				if (entry.isIntersecting) {
					entry.target.classList.add('show')
					observer.unobserve(entry.target)
				}
			})
		},
		{
			// Adjust the offset
			rootMargin: '0px 0px -25% 0px',
		}
	)

	sections.forEach((section) => observer.observe(section))

	// reset if top
	window.addEventListener('scroll', () => {
		if (window.scrollY <= 100) {
			sections.forEach((section) => section.classList.remove('show'))
			sections.forEach((section) => observer.observe(section))
		}
	})
}
// theme switcher
const switchTheme = () => {
	const toggleButton = document.querySelector('#toggleTheme')
	const body = document.body

	toggleButton.addEventListener('click', () => {
		if (body.getAttribute('data-theme') === 'dark') {
			body.setAttribute('data-theme', 'light')
			toggleButton.innerHTML = '<i class="bi bi-eye"></i>'
		} else {
			body.setAttribute('data-theme', 'dark')
			toggleButton.innerHTML = '<i class="bi bi-eye-fill"></i>'
		}
	})
}
// init
document.addEventListener('DOMContentLoaded', () => {
	setTimeout(() => {
		loadPage()
		switchTheme()
		watchScroll()
	}, 500)
})
