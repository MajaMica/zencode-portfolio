import ContactTerminal from "@/features/terminal/ContactTerminal";

export default function MobileContact() {
  return (
    <section
      className="chapter-panel mobile-contact"
      data-chapter={6}
      aria-label="Contact"
    >
      <div className="mobile-contact-terminal">
        <div className="terminal-bar">
          <span className="terminal-id">zen@portfolio</span>
          <span className="terminal-path">~/contact</span>
          <span className="terminal-state">interactive</span>
        </div>

        <ContactTerminal />
      </div>
    </section>
  );
}
