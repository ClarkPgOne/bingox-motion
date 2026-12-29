import { mount } from 'bingox'
import App from './App'
import './style.css'

// The Icons alias can serve this same entry until a host-level redirect is configured.
// Keep the detail hash, language, source filter and specific icon category intact.
if (location.hostname === 'icons.bingox.tech') {
  const gallery = new URL('https://motion.bingox.tech/')
  gallery.search = location.search
  gallery.hash = location.hash
  const category = gallery.searchParams.get('category')
  if (!category?.startsWith('icon-')) gallery.searchParams.set('category', 'icon')
  location.replace(gallery.href)
} else {
  mount(App, '#app')
}
