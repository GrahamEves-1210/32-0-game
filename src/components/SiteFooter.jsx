import './SiteFooter.css'

// The page footer: the PLAYMKR mark (the public name of Playmaker Games LLC, the owner) and the legal line.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="site-footer-maker" href="https://playmkr.net" target="_blank" rel="noopener">
        <img src="/playmkr.png" alt="Playmkr" width="153" height="34" loading="lazy" draggable={false} />
      </a>
      <span className="site-footer-legal">
        © {new Date().getFullYear()} Playmaker Games LLC. An independent fan project. Not affiliated with or endorsed by the NCAA, any college conference or any university.
      </span>
    </footer>
  )
}
