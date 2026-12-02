const stats = [
  { value: "300+", label: "Success Stories" },
  { value: "100+", label: "Expert Instructors" },
  { value: "200+", label: "Online Courses" },
  { value: "1k+", label: "Members" },
];

export default function StatsBand() {
  return (
    <section
      className="stats-section"
      id="stats"
    >
      <div className="container">
        <div className="row g-4 text-center">
          {stats.map((s) => (
            <div
              className="col-6 col-md-3"
              key={s.label}
            >
              <div className="stat-number">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
