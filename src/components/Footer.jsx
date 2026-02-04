import { site } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-5 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div>
          <div className="text-sm font-semibold">{site.name}</div>
          <div className="text-xs text-white/60">
            Building premium UI with motion • {new Date().getFullYear()}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-sm">
          <a className="text-white/70 hover:text-white transition" href="#projects">
            Projects
          </a>
          <a className="text-white/70 hover:text-white transition" href="#contact">
            Contact
          </a>
          <a className="text-white/70 hover:text-white transition" href={`mailto:${site.email}`}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
