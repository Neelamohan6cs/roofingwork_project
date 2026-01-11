import React from "react";

export default function Feedback() {
  const feedbacks = [
    {
      text:
        "எங்கள் வீட்டிற்கு ரூஃபிங் வேலை மிகச் சிறப்பாக செய்துள்ளனர். தரமான வேலை மற்றும் நேர்த்தியான முடிவு.",
      image: "/images/person_1.jpg",
      name: "ரமேஷ்",
      position: "வீட்டு உரிமையாளர்",
    },
    {
      text:
        "கடை ரூஃபிங் வேலை குறுகிய நேரத்தில் முடித்து கொடுத்தார்கள். மிகவும் நம்பகமான சேவை.",
      image: "/images/person_2.jpg",
      name: "சுரேஷ்",
      position: "வியாபாரி",
    },
    {
      text:
        "தொழிற்சாலை ரூஃபிங் வேலை உறுதியானதாகவும் அழகாகவும் செய்துள்ளனர்.",
      image: "/images/person_3.jpg",
      name: "முருகன்",
      position: "தொழிலதிபர்",
    },
  ];

  return (
    <section className="ftco-section testimony-section bg-light">
      <div className="container">

        {/* Heading */}
        <div className="row justify-content-center pb-5 mb-4">
          <div className="col-md-7 text-center">
            <span className="subheading">வாடிக்கையாளர் கருத்துகள்</span>
            <h2>மகிழ்ச்சியான வாடிக்கையாளர்கள்</h2>
          </div>
        </div>

        {/* Testimonials */}
        <div className="row">
          {feedbacks.map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div
                className="testimony-wrap p-4 h-100"
                style={{
                  background: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                }}
              >
                <div className="icon mb-3 text-center">
                  <span className="fa fa-quote-left"></span>
                </div>

                <p className="mb-4 text-center">{item.text}</p>

                <div className="d-flex align-items-center justify-content-center">
                  <div
                    className="user-img"
                    style={{
                      backgroundImage: `url(${item.image})`,
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  ></div>

                  <div className="pl-3 text-left">
                    <p className="name mb-0">{item.name}</p>
                    <span className="position">{item.position}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
