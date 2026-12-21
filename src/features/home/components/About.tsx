const PEOPLE = [
  { title: "Students", text: "Choose a course that suits your strengths and your plans.", icon: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6" /></> },
  { title: "Parents", text: "Clear answers on safety, cost and daily life.", icon: <path d="M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-6h4v6" /> },
  { title: "Families", text: "Plan the budget and the timeline together, early.", icon: <><circle cx="8.500" cy="8" r="3.500" /><path d="M2 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.500.800 4 2.600 4 5.500" /></> },
];

const HELPS = [
  { title: "Choosing a course", text: "Match your interests and results to the right program." },
  { title: "Comparing universities", text: "Public, private or branch campus, by cost and location." },
  { title: "Planning the full cost", text: "Tuition, housing, living costs and the extras." },
  { title: "Applications and papers", text: "What to prepare, and when, so nothing is missed." },
];

export function About() {
  return (
    <section id="who">
      <div className="wrap">
        <div className="who">
          <div>
            <p className="label">Who we are</p>
            <h2>Moving abroad makes the whole family nervous</h2>
            <p className="lead">Students worry about choosing the wrong course. Parents worry about safety, cost and everything in between. Malaysia Education Advisory guides both.</p>
            <p className="lead">We focus only on Malaysia, so our advice goes into real detail. If we don&apos;t know something, we&apos;ll tell you.</p>
          </div>
          <div className="helps pop">
            <h3>How we help</h3>
            <ul>
              {HELPS.map(({ title, text }) => (
                <li key={title}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>
                  <div><b>{title}</b><span>{text}</span></div>
                </li>
              ))}
            </ul>
            <a className="btn" href="#consult">Book a consultation</a>
          </div>
        </div>
        <div className="three">
          {PEOPLE.map(({ title, text, icon }) => (
            <div key={title} className="card point pop">
              <span className="mini"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
