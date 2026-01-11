import React, { useState } from "react";

const About = () => {
  const [activeTab, setActiveTab] = useState("home1");

  const tabs = [
    {
      id: "home1",
      title: "எங்கள் நோக்கம்",
      content:
        "எங்கள் நோக்கம் தரமான ரூஃபிங் சேவைகள் வழங்குவது மற்றும் வாடிக்கையாளர்களின் நம்பிக்கையை எப்போதும் நிலைநாட்டுவதே ஆகும். வீடு, கடை மற்றும் தொழிற்சாலைகளுக்கு பாதுகாப்பான, நீடித்த மற்றும் அழகான கூரை அமைப்புகளை வழங்குகிறோம்.",
    },
    {
      id: "home2",
      title: "எங்கள் கனவு",
      content:
        "மாநிலத்தின் அனைத்து பகுதிகளிலும் நம்பகமான மற்றும் தரமான ரூஃபிங் சேவைகளை வழங்கி, வாடிக்கையாளர்களின் வாழ்வில் நிம்மதியையும் பாதுகாப்பையும் கொண்டு வருவதே எங்கள் கனவு. தொழில்நுட்ப முன்னேற்றம் மற்றும் அனுபவம் மூலம் கூரைத் தொழிலில் முன்னணி ஆவது எங்கள் நோக்கம்.",
    },
    {
      id: "home3",
      title: "எங்கள் மதிப்பீடு",
      content:
        "தரமான வேலை, நேர்மையான சேவை, வாடிக்கையாளர் நம்பிக்கை, பாதுகாப்பு மற்றும் தொழிலாளர்களின் திறமை ஆகியவை எங்கள் நிறுவனத்தின் முக்கியமான மதிப்பீடுகள். இவை எங்கள் ஒவ்வொரு திட்டத்திலும் பிரதிபலிக்கப்படுகின்றன.",
    },
  ];

  return (
    <div>
    

        <section className="ftco-section ftco-no-pt ftco-no-pb bg-light">
            <div className="container">
                <div className="row d-flex no-gutters">
                {/* Left Image / Video */}
                <div className="col-md-6 d-flex">
                    <div
                    className="img img-video d-flex align-items-center justify-content-center"
                    style={{
                        backgroundImage: "url(/images/about.jpg)",
                        minHeight: "400px",
                        width: "100%",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        borderRadius: "8px",
                    }}
                    >
                    <a
                        href="https://vimeo.com/45830194"
                        className="icon-video popup-vimeo d-flex justify-content-center align-items-center"
                    >
                        <span className="fa fa-play"></span>
                    </a>
                    </div>
                </div>

                {/* Right Text / Tabs */}
                <div className="col-md-6 d-flex align-items-center">
                    <div className="py-5 pl-md-4">
                    
                    <h2 className="mb-4">
                        24 ஆண்டுகளுக்கு மேலாக வாடிக்கையாளர்களுக்கு சேவை
                    </h2>
                    <p>
                        எங்கள் நிறுவனம் , வீடு கடை மற்றும் தொழிற்சாலைகளுக்கு தரமான,
                        நீடித்த மற்றும் பாதுகாப்பான கூரை அமைப்புகளை வழங்குகிறது. வாடிக்கையாளர்களின் நம்பிக்கை எங்கள் முதன்மை, மற்றும் தொழில்நுட்ப முன்னேற்றம் மற்றும் அனுபவம் மூலம் சிறந்த சேவையை வழங்குகிறோம்.
                    </p>

                    {/* Tabs */}
                    <div className="tabulation-2 mt-4">
                        <ul className="nav nav-pills nav-fill d-md-flex d-block mb-3">
                        {tabs.map((tab) => (
                            <li key={tab.id} className="nav-item mb-2 mb-md-0">
                            <button
                                className={`nav-link py-2 ${
                                activeTab === tab.id ? "active" : ""
                                }`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.title}
                            </button>
                            </li>
                        ))}
                        </ul>

                        <div className="tab-content rounded">
                        {tabs.map((tab) => (
                            <div
                            key={tab.id}
                            className={`tab-pane fade ${
                                activeTab === tab.id ? "show active" : ""
                            }`}
                            >
                            <p>{tab.content}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                    {/* End Tabs */}
                    </div>
                </div>
                </div>
            </div>
        </section>

       

    </div>

        
        
   
  );
};

export default About;
