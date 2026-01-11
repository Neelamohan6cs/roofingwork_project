export default function Hero(){
    return(
        <div>
             <div className="hero-wrap js-fullheight">
                <div className="home-slider js-fullheight owl-carousel">

                <div
                    className="slider-item js-fullheight"
                    style={{ backgroundImage: "url(/images/bg_1.jpg)" }}
                >
                    <div className="overlay"></div>
                    <div className="container">
                    <div className="row no-gutters slider-text js-fullheight align-items-center justify-content-center">
                        <div className="col-md-10 text-center ftco-animate">
                        <div className="text w-100">
                            <h2>We are best Roofing Services</h2>
                            <h1 className="mb-4">
                            Dedicated to providing the highest quality roofing services
                            </h1>
                            <p>
                            <button className="btn btn-primary">
                                Book an appointment
                            </button>
                            </p>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>

                <div
                    className="slider-item js-fullheight"
                    style={{ backgroundImage: "url(/images/bg_2.jpg)" }}
                >
                    <div className="overlay"></div>
                    <div className="container">
                    <div className="row no-gutters slider-text js-fullheight align-items-center justify-content-center">
                        <div className="col-md-8 text-center ftco-animate">
                        <div className="text w-100">
                            <h2>We care about your home</h2>
                            <h1 className="mb-4">
                            Quality roofing at an affordable price
                            </h1>
                            <p>
                            <button className="btn btn-primary">
                                Book an appointment
                            </button>
                            </p>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>

                </div>
             </div>
        </div>
  


    );
}