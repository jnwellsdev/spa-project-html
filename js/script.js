// Theme toggle functionality
const toggleButton = document.getElementById('toggleTheme')
const body = document.body

// toggleButton.addEventListener('click', () => {
// 	console.log('out')
// 	if (body.getAttribute('data-theme') === 'dark') {
// 		body.setAttribute('data-theme', 'light')
// 		toggleButton.textContent = 'Switch to Dark Mode'
// 		console.log('in')
// 	} else {
// 		body.setAttribute('data-theme', 'dark')
// 		toggleButton.textContent = 'Switch to Light Mode'
// 	}
// })

document.addEventListener('DOMContentLoaded', function () {
	const toggleButton = document.getElementById('toggleTheme')
	const body = document.body

	toggleButton.addEventListener('click', function () {
		if (body.getAttribute('data-theme') === 'dark') {
			body.setAttribute('data-theme', 'light')
			toggleButton.innerHTML = '<i class="bi bi-sun-fill"></i>'
		} else {
			body.setAttribute('data-theme', 'dark')
			toggleButton.innerHTML = '<i class="bi bi-moon-fill"></i>'
		}
	})
})
