import React from 'react'

const Home = () => {
  return (
    <>
     
    {/* <p className="browserupgrade">You are using an <strong>outdated</strong> browser. Please <a href="https://browsehappy.com/">upgrade your browser</a> to improve your experience and security.</p> */}

   
    <div className="preloader">
        <div className="loader">
            <div className="ytp-spinner">
                <div className="ytp-spinner-container">
                    <div className="ytp-spinner-rotator">
                        <div className="ytp-spinner-left">
                            <div className="ytp-spinner-circle"></div>
                        </div>
                        <div className="ytp-spinner-right">
                            <div className="ytp-spinner-circle"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <section className="header_area">
        <div className="header_navbar">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <nav className="navbar navbar-expand-lg">
                            <a className="navbar-brand" href="index.html">
                                <img src="assets/images/logo.svg" alt="Logo" />
                            </a>
                            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="toggler-icon"></span>
                                <span className="toggler-icon"></span>
                                <span className="toggler-icon"></span>
                            </button>

                            <div className="collapse navbar-collapse sub-menu-bar" id="navbarSupportedContent">
                                <ul id="nav" className="navbar-nav ml-auto">
                                    <li className="nav-item active">
                                        <a className="page-scroll" href="#home">Home</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="page-scroll" href="#features">Feature</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="page-scroll" href="#about">About</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="page-scroll" href="#screenshot">Screenshot</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="page-scroll" href="#pricing">Pricing</a>
                                    </li>                                    
                                    <li className="nav-item">
                                        <a className="page-scroll" href="#blog">Blog</a>
                                    </li>
                                </ul>
                            </div> 
                        </nav>
                    </div>
                </div> 
            </div>
        </div> 

        <div id="home" className="header_hero d-lg-flex align-items-center">
            <img className="shape shape-1" src="assets/images/shape-1.svg" alt="shape" />
            <img className="shape shape-2" src="assets/images/shape-2.svg" alt="shape2" />
            <img className="shape shape-3" src="assets/images/shape-3.svg" alt="shape" />
            
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="header_hero_content mt-45">
                            <h2 className="header_title wow fadeInLeftBig" data-wow-duration="1.3s" data-wow-delay="0.2s">HTML App Landing Page Template</h2>
                            <p className="wow fadeInLeftBig" data-wow-duration="1.3s" data-wow-delay="0.6s">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.</p>
                            <ul>
                                <li><a className="main-btn wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="1s" href="#">Discover More</a></li>
                                <li><a className="main-btn main-btn-2 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="1.4s" href="#">Download App</a></li>
                            </ul>
                        </div> 
                    </div>
                </div>
            </div>
            <div className="header_image d-flex align-items-end">
                <div className="image wow fadeInRightBig" data-wow-duration="1.3s" data-wow-delay="1.8s">
                    <img src="assets/images/header_app.png" alt="header App" />
                    <img src="assets/images/dots.svg" alt="dots" className="dots"/>
                </div> 
            </div>
        </div>
    </section>


    <section id="features" className="features_area pt-35 pb-80">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-4 col-md-7 col-sm-8">
                    <div className="single_features mt-30 features_1 text-center wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.2s">
                        <div className="features_icon">
                            <i className="lni lni-code"></i>
                        </div>
                        <div className="features_content">
                            <h4 className="features_title">Bootstrap</h4>
                            <p>Lorem ipsum dolor sit ame consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut.</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-7 col-sm-8">
                    <div className="single_features mt-30 features_2 text-center wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.5s">
                        <div className="features_icon">
                            <i className="lni lni-layers"></i>
                        </div>
                        <div className="features_content">
                            <h4 className="features_title">HTML5</h4>
                            <p>Lorem ipsum dolor sit ame consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut.</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-7 col-sm-8">
                    <div className="single_features mt-30 features_3 text-center wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.9s">
                        <div className="features_icon">
                            <i className="lni lni-exit-down"></i>
                        </div>
                        <div className="features_content">
                            <h4 className="features_title">Free</h4>
                            <p>Lorem ipsum dolor sit ame consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut.</p>
                        </div>
                    </div>
                </div>
            </div> 
        </div> 
    </section>

    

    <section id="about" className="about_area pt-30 pb-80">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-9">
                    <div className="about_image mt-50 wow fadeInRightBig" data-wow-duration="1.3s" data-wow-delay="0.5s">
                        <img className="image" src="assets/images/about.png" alt="about" />
                        <img className="dots" src="assets/images/dots.svg" alt="dots" />
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="about_content mt-45 wow fadeInLeftBig" data-wow-duration="1.3s" data-wow-delay="0.5s">
                        <div className="section_title">
                            <h4 className="title">Discover New Experience!</h4>
                            <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sediam nonumy eirmod tempor invidunt ut labore et dolore malquyam erat, sed diam voluptua. At vero eos et accusam et justo doloes et ea rebum. Stet clita kasd gubergren, nod sea takmaa santus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sitdse ametr consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore.</p>
                        </div>
                        <a className="main-btn" href="#">Discover</a>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>


    <section id="app_features">

    </section>


    <section id="video" className="video_area pt-80 pb-80">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="section_title text-center">
                        <h4 className="title">You are using free lite version</h4>
                        <p>Please, purchase full version of the template to get all sections, features and permission to remove footer credits.</p><br />

                        <a href="https://rebrand.ly/advanced-ud" rel="nofollow" className="main-btn">Purchase Now</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

<section id="screenshot">
    
</section>
    


    <section id="pricing" className="pricing_area mt-80 pt-75 pb-80">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="section_title text-center pb-25">
                        <h4 className="title">Choose a Plan</h4>
                        <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sediam nonumy eirmod tempor invidunt ut labore et dolore.</p>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="col-lg-4 col-md-8 col-sm-10">
                    <div className="single_pricing text-center pricing_color_1 mt-30 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.2s">
                        <div className="pricing_top_bar">
                            <h5 className="pricing_title">Startup</h5>
                            <i className="lni lni-coffee-cup"></i>
                            <span className="price">$9.00</span>
                        </div>
                        <div className="pricing_list">
                            <ul>
                                <li>24/7 Support</li>
                                <li>Free Update</li>
                                <li>unimited download</li>
                            </ul>
                        </div>
                        <div className="pricing_btn">
                            <a href="#" className="main-btn main-btn-2">Get Started</a>
                        </div>
                    </div> 
                </div>
                <div className="col-lg-4 col-md-8 col-sm-10">
                    <div className="single_pricing text-center pricing_active pricing_color_2 mt-30 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.5s">
                        <div className="pricing_top_bar">
                            <h5 className="pricing_title">Standard</h5>
                            <i className="lni lni-crown"></i>
                            <span className="price">$15.00</span>
                        </div>
                        <div className="pricing_list">
                            <ul>
                                <li>24/7 Support</li>
                                <li>Free Update</li>
                                <li>unimited download</li>
                            </ul>
                        </div>
                        <div className="pricing_btn">
                            <a href="#" className="main-btn">Get Started</a>
                        </div>
                    </div> 
                </div>
                <div className="col-lg-4 col-md-8 col-sm-10">
                    <div className="single_pricing text-center pricing_color_3 mt-30 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.8s">
                        <div className="pricing_top_bar">
                            <h5 className="pricing_title">Premium</h5>
                            <i className="lni lni-diamond-alt"></i>
                            <span className="price">$20.00</span>
                        </div>
                        <div className="pricing_list">
                            <ul>
                                <li>24/7 Support</li>
                                <li>Free Update</li>
                                <li>unimited download</li>
                            </ul>
                        </div>
                        <div className="pricing_btn">
                            <a href="#" className="main-btn main-btn-2">Get Started</a>
                        </div>
                    </div> 
                </div>
            </div>
        </div>
    </section>


    


    <section id="download" className="download_app_area pt-80 mb-80">
        <div className="container">
            <div className="download_app">
                <div className="download_shape">
                    <img src="assets/images/shape-5.svg" alt="shape" />
                </div>
                <div className="download_shape_2">
                    <img src="assets/images/shape-6.png" alt="shape" />
                </div>
                <div className="download_app_content">
                    <h3 className="download_title">Download The App</h3>
                    <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sediam nonumy eirmod.</p>
                    <ul>
                        <li>
                            <a className="d-flex align-items-center" href="#">
                                <span className="icon">
                                    <i className="lni lni-play-store"></i>
                                </span>
                                <span className="content media-body">
                                    <h6 className="title">Play Store</h6>
                                    <p>Download Now</p>
                                </span>
                            </a>
                        </li>
                        <li>
                            <a className="d-flex align-items-center" href="#">
                                <span className="icon">
                                    <i className="lni lni-apple"></i>
                                </span>
                                <span className="content">
                                    <h6 className="title">App Store</h6>
                                    <p>Download Now</p>
                                </span>
                            </a>
                        </li>
                    </ul>
                </div> 
            </div>
        </div>
        <div className="download_app_image d-none d-lg-flex align-items-end">
            <div className="image wow fadeInRightBig" data-wow-duration="1.3s" data-wow-delay="0.5s">
                <img src="assets/images/download.png" alt="download" />
            </div>
        </div>
    </section>


    


    <section id="blog" className="blog_area pt-80 pb-80">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="section_title text-center pb-25">
                        <h4 className="title">From The Blog</h4>
                        <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sediam nonumy eirmod tempor invidunt ut labore et dolore.</p>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="col-lg-4 col-md-8">
                    <div className="single_blog blog_1 mt-30 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.2s">
                        <div className="blog_image">
                            <img src="assets/images/blog-1.jpg" alt="blog" />
                        </div>
                        <div className="blog_content">
                            <div className="blog_meta d-flex justify-content-between">
                                <div className="meta_date">
                                    <span>20 December, 2023</span>
                                </div>
                                <div className="meta_like">
                                    <ul>
                                        <li><a href="#"><i className="lni lni-comments-alt"></i> 20</a></li>
                                        <li><a href="#"><i className="lni lni-heart"></i> 15</a></li>
                                    </ul>
                                </div>
                            </div>
                            <h4 className="blog_title"><a href="#">Unlimited featrues with free updates.</a></h4>
                            <a href="#" className="main-btn">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-8">
                    <div className="single_blog blog_2 mt-30 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.5s">
                        <div className="blog_image">
                            <img src="assets/images/blog-2.jpg" alt="blog" />
                        </div>
                        <div className="blog_content">
                            <div className="blog_meta d-flex justify-content-between">
                                <div className="meta_date">
                                    <span>20 December, 2023</span>
                                </div>
                                <div className="meta_like">
                                    <ul>
                                        <li><a href="#"><i className="lni lni-comments-alt"></i> 20</a></li>
                                        <li><a href="#"><i className="lni lni-heart"></i> 15</a></li>
                                    </ul>
                                </div>
                            </div>
                            <h4 className="blog_title"><a href="#">Easy to use and customize the App.</a></h4>
                            <a href="#" className="main-btn">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-8">
                    <div className="single_blog blog_3 mt-30 wow fadeInUp" data-wow-duration="1.3s" data-wow-delay="0.8s">
                        <div className="blog_image">
                            <img src="assets/images/blog-3.jpg" alt="blog" />
                        </div>
                        <div className="blog_content">
                            <div className="blog_meta d-flex justify-content-between">
                                <div className="meta_date">
                                    <span>20 December, 2023</span>
                                </div>
                                <div className="meta_like">
                                    <ul>
                                        <li><a href="#"><i className="lni lni-comments-alt"></i> 20</a></li>
                                        <li><a href="#"><i className="lni lni-heart"></i> 15</a></li>
                                    </ul>
                                </div>
                            </div>
                            <h4 className="blog_title"><a href="#">Super fast and strong security.</a></h4>
                            <a href="#" className="main-btn">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>


    


    <section id="footer" className="footer_area pt-75 pb-80">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-7">
                    <div className="footer_subscribe text-center">
                        <h3 className="subscribe_title">Subscribe our newsletter</h3>
                        <p>Join thousands of users who believe this is the one app.</p>
                        
                        <div className="subscribe_form">
                            <form action="#">
                                <input type="text" placeholder="Enter Email..." />
                                <button className="main-btn">Subscribe</button>
                            </form>
                        </div> 
                    </div>
                    <div className="footer_social text-center mt-60">
                        <ul>
                            <li><a href="#"><span className="lni lni-facebook-filled"></span></a></li>
                            <li><a href="#"><span className="lni lni-twitter-original"></span></a></li>
                            <li><a href="#"><span className="lni lni-instagram-filled"></span></a></li>
                            <li><a href="#"><span className="lni lni-linkedin-original"></span></a></li>
                        </ul>
                    </div>
                    <div className="footer_copyright text-center mt-55">
                        <p>Copyright &copy; 2023. Designed and Developed by <a href="https://uideck.com" target="_blank" rel="nofollow">UIdeck</a> Distributed by <a href="https://themewagon.com" target="_blank">ThemeWagon</a></p>
                    </div>
                </div>
            </div>
        </div>
    </section>


    


    <a href="#" className="back-to-top"><i className="lni lni-chevron-up"></i></a>


    


    <section className="">
        <div className="container">
            <div className="row">
                <div className="col-lg-">
                    
                </div>
            </div>
        </div>
    </section>

    
    </>
  )
}

export default Home