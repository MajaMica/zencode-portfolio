export default function Terminal() {
  return (
    <aside
      className="portfolio-terminal"
      aria-label="Interactive terminal"
    >
      <div className="terminal-sheen" aria-hidden="true" />

      <div className="terminal-bar">
        <span className="terminal-id">zen@portfolio</span>
        <span className="terminal-path">~/identity</span>
        <span className="terminal-state">live</span>
      </div>

      <div className="terminal-body">
        <div className="terminal-line command">whoami</div>
        <div className="terminal-line primary">zencode</div>
        <div className="terminal-line muted">
          senior full-stack developer
        </div>

        <div className="terminal-details">
          <div>experience   7 years, production</div>
          <div>scope        interface to infrastructure</div>
          <div>seeking      engineering roles, Germany</div>
          <div className="accent">
            status       open to conversations
          </div>
        </div>

        <div className="terminal-line command">
          echo $PHILOSOPHY
        </div>

        <div className="terminal-line muted">
          &quot;Purposeful engineering. Independent thinking.&quot;
        </div>
      </div>

      <div className="terminal-form">
        <span>&gt;</span>
        <input
          type="text"
          aria-label="Terminal command"
          placeholder="type help"
          autoComplete="off"
          spellCheck={false}
          disabled
        />
      </div>
    </aside>
  );
}