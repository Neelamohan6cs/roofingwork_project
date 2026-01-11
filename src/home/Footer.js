import React from "react";

export default function Footer() {
  const services = [
    { title: "செட் வேலை (Set Work)" },
    { title: "கிரில் வேலை (Grill Work)" },
    { title: "செட்டர் வேலை (Setter Work)" },
    { title: "பொதுப் வேலை (General Work)" },
    { title: "SS வேலை (Stainless Steel Work)" },
    { title: "Commercial Roofing" },
  ];

  return (
    <footer className="footer ftco-section" style={{ background: "#222", color: "#fff", padding: "60px 0" }}>
      <div className="container">
        <div className="row mb-5">

          {/* Company Info */}
          <div className="col-md-4 col-lg">
            <div className="ftco-footer-widget mb-4">
              <h2 className="logo" style={{ color: "#fff" }}>
                <a href="/" style={{ color: "#fff", textDecoration: "none" }}>
                  <span className="flaticon-roof-2 mr-2"></span>
                  Roofing
                </a>
              </h2>
              <p>
                வீடு, கடை மற்றும் தொழிற்சாலைகளுக்கு தரமான, நீடித்த மற்றும்
                பாதுகாப்பான ரூஃபிங் மற்றும் இரும்பு வேலைகளை நம்பகமாக வழங்கும் நிறுவனம்.
              </p>
              <ul className="ftco-footer-social list-unstyled mt-4">
                <li><a href="#"><span className="fa fa-facebook" style={{ color: "#fff" }}></span></a></li>
                <li><a href="#"><span className="fa fa-instagram" style={{ color: "#fff" }}></span></a></li>
                <li><a href="#"><span className="fa fa-whatsapp" style={{ color: "#fff" }}></span></a></li>
              </ul>
            </div>
          </div>

          {/* Services (row-wise, white text) */}
          <div className="col-md-4 col-lg">
            <div className="ftco-footer-widget mb-4 ml-md-5">
              <h2 className="ftco-heading-2" style={{ color: "#fff" }}>எங்கள் சேவைகள்</h2>
              <div className="d-flex flex-wrap">
                {services.map((service, index) => (
                  <div
                    key={index}
                    style={{
                      width: "50%", // Two services per row
                      padding: "5px 0",
                      display: "flex",
                      alignItems: "center",
                      color: "#fff", // White text
                    }}
                  >
                    <span className="fa fa-check mr-2" style={{ color: "#f15a24" }}></span>
                    <span>{service.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 col-lg">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2" style={{ color: "#fff" }}>தொடர்பு விபரம்</h2>
              <div className="block-23 mb-3">
                <ul>
                  <li style={{ color: "#fff" }}>
                    <span className="icon fa fa-map-marker"></span>
                    <span className="text">ராஜா , தெரணி, பெரம்பலூர், தமிழ்நாடு</span>
                  </li>
                  <li>
                    <a href="tel:+919876543210" style={{ color: "#fff", textDecoration: "none" }}>
                      <span className="icon fa fa-phone"></span>
                      <span className="text">+91 98765 43210</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:roofing@gmail.com" style={{ color: "#fff", textDecoration: "none" }}>
                      <span className="icon fa fa-paper-plane"></span>
                      <span className="text">roofing@gmail.com</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
