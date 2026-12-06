"use client";

import Image from "next/image";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { contact } from "@/content/contact";
import type { ContactDictionary, TerminalDictionary } from "@/content/types";

type CommandResult = {
  id: number;
  command: string;
  lines: string[];
  link?: {
    label: string;
    href: string;
  };
};

export default function ContactTerminal({
  content,
  terminal,
}: {
  content: ContactDictionary;
  terminal: TerminalDictionary;
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandResult[]>([]);
  const [showIntro, setShowIntro] = useState(true);
  const nextId = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (history.length > 0 && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  function execute(value: string) {
    const command = value.trim().toLowerCase();

    if (!command) return;

    setInput("");

    if (command === "clear") {
      setHistory([]);
      setShowIntro(false);
      return;
    }

    const result: CommandResult = {
      id: nextId.current++,
      command,
      lines: [],
    };

    switch (command) {
      case "help":
        result.lines = content.commands.map(
          (item) =>
            `${item.name.padEnd(15)} ${item.description}`,
        );
        break;

      case "whoami":
        result.lines = [
          contact.name,
          content.role,
          ...content.whoami,
        ];
        break;

      case "stack":
        result.lines = content.stack;
        break;

      case "availability":
        result.lines = content.availabilityOutput;
        break;

      case "contact":
        result.lines = [
          contact.name,
          contact.email,
        ];
        result.link = {
          label: content.sendEmail,
          href: `mailto:${contact.email}`,
        };
        break;

      case "github":
        result.link = {
          label: contact.github,
          href: contact.github,
        };
        break;

      case "linkedin":
        result.link = {
          label: content.openLinkedin,
          href: contact.linkedin,
        };
        break;

      default:
        result.lines = [
          `${content.unknownCommand}: ${command}`,
          content.helpMessage,
        ];
    }

    setHistory((previous) => [
      ...previous.slice(-49),
      result,
    ]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    execute(input);
  }

  return (
    <>
      <div
        className="terminal-body contact-terminal-body"
        ref={bodyRef}
      >
        {showIntro && (
          <div className="contact-intro">
            <div className="terminal-line command">
              career --next
            </div>

            <h2 className="contact-heading">
              {content.heading}
              <em>{content.accent}</em>
            </h2>

            <p className="contact-description">
              {content.description}
            </p>

            <div className="contact-availability">
              {content.availability.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="contact-links">
              <a href={`mailto:${contact.email}`}>
                {content.emailLabel}
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <Image
                src="/images/zencode-logo.webp"
                alt="ZenCode"
                width={640}
                sizes="(max-width: 860px) 108px, (max-width: 1100px) 88px, (max-width: 1600px) 8vw, 128px"
                height={214}
                className="contact-brand"
              />
            </div>

            <div className="contact-command-hint">
              {content.hintBefore}{" "}
              <button
                type="button"
                onClick={() => execute("help")}
              >
                help
              </button>
              {" "}{content.hintAfter}
            </div>
          </div>
        )}

        <div
          className="contact-history"
          role="log"
          aria-label={content.outputLabel}
          aria-live="polite"
        >
          {history.map((result) => (
            <div
              className="terminal-section"
              key={result.id}
            >
              <div className="terminal-line command">
                {result.command}
              </div>

              {result.lines.map((line, index) => (
                <div
                  className="terminal-line"
                  key={index}
                >
                  {line}
                </div>
              ))}

              {result.link && (
                <a
                  className="contact-output-link"
                  href={result.link.href}
                  target={
                    result.link.href.startsWith("https:")
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                >
                  {result.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="contact-quick-commands">
        {content.commands.map((item) => (
          <button
            type="button"
            key={item.name}
            onClick={() => execute(item.name)}
            aria-label={item.description}
          >
            {item.name}
          </button>
        ))}
      </div>

      <form
        className="terminal-form contact-terminal-form"
        onSubmit={handleSubmit}
      >
        <span>&gt;</span>

        <input
          type="text"
          aria-label={terminal.commandLabel}
          placeholder={terminal.placeholder}
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />

        <button type="submit">
          {content.enterLabel}
        </button>
      </form>
    </>
  );
}
