import {CONTACT} from "@/lib/site";
import type {I18n} from "@/i18n/types";

export default function Footer({t}: {t: I18n}) {
  return (
    <footer className="colophon">
      <div className="wrap colophon-row">
        <span>
          © {new Date().getFullYear()} {t.footer}
        </span>
        <span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </span>
      </div>
    </footer>
  );
}
