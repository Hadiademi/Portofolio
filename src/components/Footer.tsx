import { socialLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} Hadi Ademi. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            GitHub
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${socialLinks.email}`}
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
