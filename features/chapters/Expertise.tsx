const stack = [
  {
    label: "Languages",
    technologies: "PHP · JavaScript · TypeScript",
  },
  {
    label: "Frontend",
    technologies: "React · Next.js · React Native",
  },
  {
    label: "Backend",
    technologies: "PHP · Node.js · REST APIs",
  },
  {
    label: "Data",
    technologies: "MySQL · PostgreSQL · Supabase",
  },
  {
    label: "Platforms",
    technologies: "WordPress · WooCommerce · Sage",
  },
  {
    label: "Tooling",
    technologies: "Git · Blade · Tailwind CSS",
  },
];

export default function Expertise() {
  return (
    <section
      className="chapter-panel expertise"
      data-chapter="2"
      aria-labelledby="expertise-heading"
      inert
    >
      <div className="eyebrow">
        <b>03</b> Expertise
      </div>

      <h2 id="expertise-heading">
        Engineering
        <em>across layers.</em>
      </h2>

      <div className="expertise-stack">
        {stack.map((item) => (
          <div
            className="expertise-row"
            key={item.label}
          >
            <span>{item.label}</span>
            <strong>{item.technologies}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}