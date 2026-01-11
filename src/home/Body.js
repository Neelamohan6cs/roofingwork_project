export default function Services() {
  return (
    <section className="ftco-section">
      <div className="container">
        <div className="row justify-content-center pb-5 mb-3">
          <div className="col-md-8 heading-section text-center">
            <span className="subheading">We offer Services</span>
            <h2>எங்கள் கூரை & இரும்பு வேலை சேவைகள்</h2>
            <p className="mt-3">
              வீடு, கடை, தொழிற்சாலை மற்றும் கமர்ஷியல் கட்டிடங்களுக்கு  
              அனுபவமுள்ள தொழிலாளர்களால் தரமான வேலைகள் செய்யப்படுகின்றன.
            </p>
          </div>
        </div>

        <div className="row">
          {[
            {
              icon: "flaticon-roof",
              title: "செட் வேலை (Set Work)",
              desc: "வீடுகள், கடைகள் மற்றும் தொழிற்சாலைகளுக்கு உறுதியான ரூஃபிங் செட் வேலை செய்யப்படும். நீண்ட காலம் பயன்படும் வகையில் வலுவான மற்றும் பாதுகாப்பான வேலை."
            },
            {
              icon: "flaticon-roof-2",
              title: "கிரில் வேலை (Grill Work)",
              desc: "ஜன்னல், கதவு, பால்கனி மற்றும் பாதுகாப்பிற்கான இரும்பு கிரில் வேலைகள் அழகாகவும் உறுதியாகவும் உங்கள் தேவைக்கேற்ற வடிவத்தில் செய்யப்படும்."
            },
            {
              icon: "flaticon-roof-1",
              title: "செட்டர் வேலை (Setter Work)",
              desc: "ரூஃபிங் ஷீட், கலர் ஷீட், டைல் மற்றும் பிற ரூஃபிங் பொருட்கள் சரியான அளவிலும் தரத்திலும் பொருத்தப்படும்."
            },
            {
              icon: "flaticon-roof-3",
              title: "பொதுப் வேலை (General Work)",
              desc: "பழைய ரூஃபிங் சரி செய்தல், மேன்டனன்ஸ், லீக்கேஜ் சரி செய்தல் மற்றும் சிறிய முதல் பெரிய அனைத்து பொதுப் பணிகளும் செய்யப்படும்."
            },
            {
              icon: "flaticon-roof-5",
              title: "SS வேலை (Stainless Steel Work)",
              desc: "SS கேட், SS கிரில், ஹேண்ட்ரெயில், SS ரூஃபிங் மற்றும் அனைத்து Stainless Steel வேலைகளும் உயர்தரமாக செய்யப்படும்."
            },
            {
              icon: "flaticon-roof-4",
              title: "Commercial Roofing",
              desc: "கடை, கம்பெனி, வேர் ஹவுஸ் மற்றும் கமர்ஷியல் கட்டிடங்களுக்கு பெரிய அளவிலான ரூஃபிங் வேலைகள் திட்டமிட்டு செய்யப்படும்."
            }
          ].map((service, index) => (
            <div key={index} className="col-md-4 services mb-4">
              <div className="d-flex">
                <div className="icon d-flex justify-content-center align-items-center">
                  <span className={service.icon}></span>
                </div>
                <div className="media-body pl-3">
                  <h3 className="heading">{service.title}</h3>
                  <p>{service.desc}</p>
                  <p>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="btn-custom"
                    >
                      மேலும் அறிய
                    </a>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
