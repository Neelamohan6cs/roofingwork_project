import React from "react";

export default function Services() {
  const services = [
    {
      image: "/images/setwork.png",
      title: "செட் வேலை (Set Work)",
      desc: "வீடுகள், கடைகள் மற்றும் தொழிற்சாலைகளுக்கு உறுதியான ரூஃபிங் செட் வேலை. நீண்ட காலம் பயன்படும் தரமான வேலை."
    },
    {
      image: "/images/grillwork.png",
      title: "கிரில் வேலை (Grill Work)",
      desc: "ஜன்னல், கதவு மற்றும் பாதுகாப்பிற்கான இரும்பு கிரில் வேலைகள் அழகாகவும் உறுதியாகவும் செய்யப்படும்."
    },
    {
      image: "/images/setterwork.png",
      title: "செட்டர் வேலை (Setter Work)",
      desc: "ரூஃபிங் ஷீட், கலர் ஷீட் மற்றும் டைல் பொருத்தும் வேலைகள் அனுபவமுள்ள தொழிலாளர்களால் செய்யப்படும்."
    },
    {
      image: "/images/grillwork.png",
      title: "பொதுப் வேலை (General Work)",
      desc: "பழைய ரூஃபிங் சரி செய்தல், மேன்டனன்ஸ் மற்றும் அனைத்து பொதுப் பணிகளும் செய்யப்படும்."
    },
    {
      image: "/images/setwork.png",
      title: "SS வேலை (Stainless Steel Work)",
      desc: "SS கேட், ஹேண்ட்ரெயில், கிரில் மற்றும் ரூஃபிங் தொடர்பான அனைத்து SS வேலைகளும் செய்யப்படும்."
    },
    {
      image: "/images/grillwork.png",
      title: "Commercial Roofing",
      desc: "கடை, கம்பெனி மற்றும் வேர் ஹவுஸ்களுக்கு பெரிய அளவிலான ரூஃபிங் வேலைகள் திட்டமிட்டு செய்யப்படும்."
    }
  ];

  return (
    <section className="services-section" style={{ padding: "60px 0", background: "#f8f9fa" }}>
      <div className="container">
        <div className="row text-center mb-4">
          <div className="col">
            <h2>எங்கள் சேவைகள்</h2>
          </div>
        </div>
        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-md-4 col-sm-6 mb-4">
              <div
                className="service-card"
                style={{
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  textAlign: "center",
                  height: "100%"
                }}
              >
                <div
                  className="service-image"
                  style={{
                    width: "100%",
                    height: "200px", // adjust card image height
                    marginBottom: "15px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f0f0f0"
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover" // makes image cover the div
                    }}
                  />
                </div>
                <h5 style={{ marginBottom: "10px" }}>{service.title}</h5>
                <p style={{ fontSize: "14px", color: "#555" }}>{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
