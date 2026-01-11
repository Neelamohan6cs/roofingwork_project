import React from "react";

const Contact = () => {
  return (
    <>
      {/* Contact Section */}
      <section
        className="ftco-section"
        style={{ backgroundColor: "#ffffff", padding: "60px 0" }}
      >
        <div className="container">
          <div className="row">

            {/* Left: Google Map */}
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="w-100 border rounded overflow-hidden">
                <iframe
                  title="Raja Therani Perambalur"
                  src="https://www.google.com/maps?q=Raja%20Therani%20Perambalur&output=embed"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Right: Contact Details */}
            <div className="col-lg-6 d-flex align-items-center">
              <div
                className="w-100 border rounded p-5"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <h3 className="mb-4">Contact Us</h3>

                <div className="mb-4 d-flex">
                  <span
                    className="fa fa-map-marker mr-3 mt-1"
                    style={{ fontSize: "24px" }}
                  ></span>
                  <p className="mb-0">
                    <strong>Address:</strong><br />
                    Raja Complex,<br />
                    Therani Main Road,<br />
                    Perambalur – 621212,<br />
                    Tamil Nadu, India
                  </p>
                </div>

                <div className="mb-4 d-flex">
                  <span
                    className="fa fa-phone mr-3 mt-1"
                    style={{ fontSize: "24px" }}
                  ></span>
                  <p className="mb-0">
                    <strong>Phone:</strong><br />
                    +91 98765 43210
                  </p>
                </div>

                <div className="mb-4 d-flex">
                  <span
                    className="fa fa-paper-plane mr-3 mt-1"
                    style={{ fontSize: "24px" }}
                  ></span>
                  <p className="mb-0">
                    <strong>Email:</strong><br />
                    info@yoursite.com
                  </p>
                </div>

                <div className="d-flex">
                  <span
                    className="fa fa-globe mr-3 mt-1"
                    style={{ fontSize: "24px" }}
                  ></span>
                  <p className="mb-0">
                    <strong>Website:</strong><br />
                    www.yoursite.com
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
