export default function Header() {
  return (
    <div>
      <div className="wrap">
        <div className="container">
          <div
            className="row align-items-center"
            style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}
          >
            {/* Brand / Logo */}
            <div
              className="col-12 col-sm-6 d-flex align-items-center mb-2 mb-sm-0"
              style={{ justifyContent: "flex-start" }}
            >
              <a
                className="navbar-brand d-flex align-items-center"
                href="/"
                style={{
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                  color: "#fff",
                  textDecoration: "none",
                  flexWrap: "wrap"
                }}
              >
                {/* Icon */}
                <div
                  className="icon d-flex align-items-center justify-content-center me-2"
                  style={{ fontSize: "1.5rem" }}
                >
                  <span className="flaticon-roof-2"></span>
                </div>
                ராஜா ரூஃபிங் வர்க்ஸ்
              </a>
            </div>

            {/* Phone Number */}
            <div
              className="col-12 col-sm-6 d-flex align-items-center"
              style={{ justifyContent: "flex-end" }}
            >
              <div className="contact-info d-flex align-items-center">
                <span className="fa fa-phone me-2" aria-hidden="true"></span>
                <a
                  href="tel:+919876543210"
                  className="text-decoration-none"
                  aria-label="Phone"
                >
                  <strong style={{ color: "white" }}>+91 98765 43210</strong>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
