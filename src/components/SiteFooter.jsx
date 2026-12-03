import './SiteFooter.css'

// The page footer: the PLAYMKR mark (the public name of Playmaker Games LLC, the owner) and the legal line.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="site-footer-maker">
        <img src="/playmkr.png" alt="PLAYMKR" width="153" height="34" loading="lazy" draggable={false} />
      </span>
      <span className="site-footer-legal">
        © {new Date().getFullYear()} Playmaker Games LLC. An independent fan project. Not affiliated with or endorsed by the NCAA, any college conference or any university.
      </span>
    </footer>
  )
}
