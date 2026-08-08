;(function () {
  function applyTheme(theme) {
    const body = document.body
    const cards = document.querySelectorAll('#card')
    const map = document.querySelector('#map')
    body.classList.remove('dark', 'light')
    body.classList.add(theme === 'dark' ? 'dark' : 'light')
    for (let i of cards) {
      i.classList.remove('dark', 'light')
      i.classList.add(theme === 'dark' ? 'dark' : 'light')
    }
    if (map) {
      map.classList.remove('dark', 'light')
      map.classList.add(theme === 'dark' ? 'dark' : 'light')
    }
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {}
    const btn = document.getElementById('themeToggle')
    if (btn) {
      btn.classList.toggle('moon', theme === 'dark')
      btn.classList.toggle('sun', theme !== 'dark')
    }
    if (typeof mode === 'function') {
      try {
        mode()
      } catch (e) {}
    }
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem('theme')
    } catch (e) {
      return null
    }
  }

  function getPreferredTheme() {
    return window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }

  function toggleTheme() {
    const current = document.body.classList.contains('dark') ? 'dark' : 'light'
    const next = current === 'dark' ? 'light' : 'dark'
    applyTheme(next)
  }

  document.addEventListener('DOMContentLoaded', () => {
    let stored = getStoredTheme()
    if (!stored) stored = getPreferredTheme()
    applyTheme(stored)
    const btn = document.getElementById('themeToggle')
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault()
        toggleTheme()
      })
    }
  })
})()
