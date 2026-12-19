// Public contact configuration. Values come from environment variables (.env).
// Empty values stay hidden on the website. Nothing is invented.
export const siteConfig = {
  formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  facebook: import.meta.env.VITE_FACEBOOK_URL || '',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
  github: import.meta.env.VITE_GITHUB_URL || '',
}
export const navItems = ['home', 'about', 'team', 'projects', 'services', 'innovation', 'contact']
