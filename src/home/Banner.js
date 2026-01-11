import Slider from "react-slick";

export default function Banner() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <section className="menu-wrap">
      {/* HERO SLIDER */}
      <Slider {...settings}>
        {/* SLIDE 1 */}
        <div>
          <div
            style={{
              backgroundImage: "url(/images/bg_1.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "100vh",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Optional overlay for text readability */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0, 0, 0, 0.25)", // reduce darkness
              }}
            ></div>

            <div
              className="text-center text-white"
              style={{ zIndex: 2, padding: "0 15px" }}
            >
              
                <h1 className="mb-4">
                  தரமான, பாதுகாப்பான மற்றும் நீடித்த கூரை சேவைகள் உங்கள் வீட்டிற்கும் வணிகத்திற்கும்.
                </h1>

              
            </div>
          </div>
        </div>

        {/* SLIDE 2 */}
        <div>
          <div
            style={{
              backgroundImage: "url(/images/bg_2.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "100vh",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
         
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0, 0, 0, 0.25)",
              }}
            ></div>

            <div
              className="text-center text-white"
              style={{ zIndex: 2, padding: "0 15px" }}
            >
              
              <h3 className="mb-4">
                கூரை அமைப்பை நீண்ட காலம் நிலைத்திருப்பதை உறுதி செய்கிறது. பழைய கூரை பழுதுபார்த்தல் முதல் முழுமையான நிறுவலுகள் வரை.
              </h3>
             

              
            </div>
          </div>
        </div>
      </Slider>
    </section>
  );
}
