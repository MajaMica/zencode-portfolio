import ContactTerminal from "@/features/terminal/ContactTerminal";
import type { ContactDictionary, TerminalDictionary } from "@/content/types";

export default function MobileContact({
  content,
  terminal,
}: {
  content: ContactDictionary;
  terminal: TerminalDictionary;
}) {
  return (
    <section
      className="chapter-panel mobile-contact"
      data-chapter={6}
      aria-label={content.ariaLabel}
    >
      <div className="mobile-contact-terminal">
        <div className="terminal-bar">
          <span className="terminal-id">zen@portfolio</span>
          <span className="terminal-path">~/contact</span>
          <span className="terminal-state">{terminal.interactive}</span>
        </div>

        <ContactTerminal content={content} terminal={terminal} />
      </div>
    </section>
  );
}
