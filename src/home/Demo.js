import React, { useEffect, useState } from "react";

export default function Demo() {
  const counters = [
    { icon: "fa-calendar", number: 24, label: "ஆண்டுகளின் அனுபவம்" },
    { icon: "fa-briefcase", number: 8500, label: "முடிக்கப்பட்ட திட்டங்கள்" },
    { icon: "fa-users", number: 2342, label: "மகிழ்ச்சியான வாடிக்கையாளர்கள்" },
    { icon: "fa-bar-chart", number: 30, label: "வணிக கூட்டாளர்கள்" },
  ];

  const [counts, setCounts] = useState(counters.map(() => 0));

  useEffect(() => {
    const timer = setInterval(() => {
      setCounts((prev) =>
        prev.map((val, i) =>
          val < counters[i].number
            ? val + Math.ceil(counters[i].number / 80)
            : counters[i].number
        )
      );
    }, 25);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="counter-section">
      <div className="container">
        <div className="row text-center">
          {counters.map((item, i) => (
            <div key={i} className="col-md-3 col-sm-6 mb-4">
              <div className="counter-card">
                <div className="counter-icon">
                  <i className={`fa ${item.icon}`} />
                </div>

                <h2 className="counter-number">{counts[i]}</h2>

                <p className="counter-label">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
