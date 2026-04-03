
import React, { useEffect, useState }from 'react';
import { Link } from 'react-router-dom';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import image1 from '../assets/images/r2.png';
import icon from '../assets/images/icon.png';

import image2 from '../assets/images/p1.jpg';
import image3 from '../assets/images/p2.jpg';
import image4 from '../assets/images/p3.jpg';
import image5 from '../assets/images/p4.jpg';
import image6 from '../assets/images/p5.jpg';

import image7 from '../assets/images/r1.png';
import image8 from '../assets/images/r2.png';

import image9 from '../assets/images/a1.jpg';
import image10 from '../assets/images/i4.avif';

import image11 from '../assets/images/p6.jpg';
import image12 from '../assets/images/p7.jpg';
import image13 from '../assets/images/p8.jpg';

import image14 from '../assets/images/s2.jpg';
import image15 from '../assets/images/s4.jpg';
import image16 from '../assets/images/s5.jpg';
import image17 from '../assets/images/s6.jpg';
import image18 from '../assets/images/s7.jpg';

import image19 from '../assets/images/t1.jpg';
import image20 from '../assets/images/t2.jpg';
import image21 from '../assets/images/t3.jpg';
import image22 from '../assets/images/t4.jpg';
import image23 from '../assets/images/t5.jpg';

import image24 from '../assets/images/t6.jpg';
import image25 from '../assets/images/t7.jpg';
import image26 from '../assets/images/t8.jpg';

import image27 from '../assets/images/t6.jpg';
import image28 from '../assets/images/t7.jpg';
import image29 from '../assets/images/t8.jpg';
import image30 from '../assets/images/t9.jpg';
import image31 from '../assets/images/t13.jpg';
import image32 from '../assets/images/t10.jpg';
import image33 from '../assets/images/t11.jpg';
import image34 from '../assets/images/t12.jpg';
import image35 from '../assets/images/t6.jpg';


function Home() {

  

              
  // ===== TIMER STATE =====
  const [time, setTime] = useState({
    days: 6,
    hours: 12,
    minutes: 30,
    seconds: 25,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);



const products = [
  {
    id: 1,
    category: "Makeup",
    name: "Smooth Foundation",
    rating: 5.0,
    discount: "30% Off",
    image: image16
  },
  {
    id: 2,
    category: "Body Care",
    name: "Smooth Body Cream",
    rating: 5.0,
    discount: "50% Off",
    image: image17
  }
];






  return (
    

<>









  


 <div className="home">

      {/* TOP BAR */}
      <div className="topbar">
        <p>Call Us: 9360814468</p>
        <p>Sign up and GET 20% OFF for your first order</p>

        <div className="icons">
          <i className="fa-brands fa-facebook-f"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-twitter"></i>
        </div>
      </div>
</div>







        <nav class="navbar navbar-expand-lg bg-white shadow-sm py-3">
  <div class="container">

    
    
<a class="navbar-brand fw-bold fs-4" href="#">
  <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
      GLOWCARE<span style={{color:"#e8a39d"}}></span>
      
    </a>





    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

 
    <div class="collapse navbar-collapse" id="navbarNav">

      <ul class="navbar-nav mx-auto gap-1 fw-semibold text-start">

        <li class="nav-item">
          <a class="nav-link active" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Skincare</a>
        </li>
      <li class="nav-item">
          <a class="nav-link" href="#">Makeup</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#">About us</a>
        </li>
 <li class="nav-item">
          <a class="nav-link" href="#">Blogs</a>
        </li>
      </ul>

   
      <div class="d-flex align-items-center gap-3 justify-content-center mt-3 mt-lg-0">

        <a href="#" class="text-dark">
          <i class="bi bi-search fs-5"></i>
        </a>
         <a href="#" class="text-dark">
          <i class="bi bi-person fs-5"></i>
        </a>
        <a href="#" class="text-dark">
          <i class="bi bi-bag fs-5"></i>
        </a>
       <a href="#" class="text-dark">
          <i class="bi bi-heart fs-5"></i>
        </a>
        

      </div>

    </div>

  </div>
</nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <p className="tagline">Glow with Confidence, Shop with Trust</p>

          <h1>
            Your Ultimate <span>Beauty & Cosmetics Hub</span>
          </h1>

          <p className="desc">
           Experience a routine that not only improves your skin but also boosts your confidence every day.
          </p>

          <div className="buttons">
            <button className="shop-btn">Shop Now →</button>
          <a href="#">View All Products</a>
          </div>
        </div>

        <div className="hero-image">
          <img src={image1} alt="beauty" />
          <div className="badge left">Fast Delivery</div>
          <div className="badge right">Secure Payment</div>
        </div>
      </section>

      <div className="categories">
  <div className="categories-track">
    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>

    {/* duplicate for smooth loop */}
    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>

    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>
    
  </div>
</div>







  

 

<section className="category-section">
  <div className="container">

    
    <div className="category-title mb-5 text-center">
      <h5>Our Categories</h5>
      <h2>Shop By <span>Category</span></h2>
    </div>

    
    <div className="row justify-content-center text-center">

      <div className="col-6 col-md-2 category-card">
        <img src={image2} alt=""/>
        <h6>Skin Care</h6>
        <p>52 Products</p>
      </div>

      <div className="col-6 col-md-2 category-card">
        <img src={image3}alt=""/>
        <h6>Makeup</h6>
        <p>48 Products</p>
      </div>

      <div className="col-6 col-md-2 category-card">
        <img src={image4} alt=""/>
        <h6>Hair Care</h6>
        <p>68 Products</p>
      </div>

      <div className="col-6 col-md-2 category-card">
        <img src={image5} alt=""/>
        <h6>Fragrances</h6>
        <p>27 Products</p>
      </div>

      <div className="col-6 col-md-2 category-card">
        <img src={image6} alt=""/>
        <h6>Nail Care</h6>
        <p>36 Products</p>
      </div>

    </div>

  </div>
</section>







    <section className="banner-section">
      <div className="container">
        <div className="row g-4">

          {/* Left Banner */}
          <div className="col-lg-6">
            <div className="banner-card light-banner">
              <div className="banner-content">
                <span className="badge">Flat 25% Discount</span>
                <br></br>
                <h2>
                  Special <span>Hair Care</span> Deals
                </h2>
                <p>Healthy, glowing skin begins with the right care.</p>
                <a href="#" className="btn btn-dark">Shop Now →</a>
              </div>
              <img src={image7} alt="hair care" />
            </div>
          </div>

          {/* Right Banner */}
          <div className="col-lg-6">
            <div className="banner-card green-banner">
              <div className="banner-content text-white">
                <span className="badge bg-light text-dark">
                  Flat 20% Discount
                </span>
                <br></br>
                <h2>
              Save Big on <span>Skincare</span>
                </h2>
                <p>Healthy, glowing skin begins with the right care.</p>
                <a href="#" className="btn btn-light">Shop Now →</a>
              </div>
              <img src={image8} alt="skincare" />
            </div>
          </div>

        </div>
      </div>
    </section>
  



    <section className="about-section">
      <div className="container">
        <div className="row align-items-center g-4">

  
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center g-4">

          {/* LEFT IMAGES */}
          <div className="col-lg-6">
            <div className="about-images">

              <div className="img-box img1">
                <img src={image9} alt="img1" />
              </div>

              

             </div> 
          </div>

          
     



          {/* RIGHT CONTENT */}
          <div className="col-lg-6">
            <div className="about-content">
              <h3>About Us</h3>
              <h2>
                Your Journey to <span>Effortless Elegance</span>
              </h2>
              <p>
               Healthy, glowing skin begins with the right care.
              </p>

              {/* Stats */}
              <div className="stats-box">
                <div>
                  <h4>24+</h4>
                  <p>Categories</p>
                </div>
                <div>
                  <h4>2500+</h4>
                  <p>Products</p>
                </div>
                <div>
                  <h4>99%</h4>
                  <p>Satisfied Customer</p>
                </div>
              </div>
<br></br>
              <h6 className="signature">Ashwin</h6>
            </div>
          </div>

        </div>
      </div>
    </section>
  </div>
</div>
</section>





    <div className="products-section">
      <div className="products-header">
        <div>
          <h3>Our Products</h3>
          <h2 className="title">
            Our <span className="highlight">Best Sellers</span> Products
          </h2>
        </div>
        <br></br>
        <button className="view-btn">View All Products</button>
      </div>
<br></br>
      

      <div className="products-grid">
        {/* Product Card 1 */}
        <div className="product-card">
          <div className="image-box">
            <span className="badge">50% off</span>
            <img
              src={image11}
              alt="SilkSculpt Serum"
              className="product-img"
            />
            <div className="timer">
              <span>06 Days</span>
              <span>12 Hours</span>
              <span>30 Mins</span>
              <span>25 Sec</span>
            </div>
          </div>
          <div className="product-info">
            <h4 className="category-text">Skin Care</h4>
            <h3 className="product-name">SilkSculpt Serum</h3>
            <div className="rating">⭐ 4.9</div>
            <div className="price">
              <span className="new-price">$35.00</span>
              <span className="old-price">$70.00</span>
            </div>
          </div>
        </div>

        {/* Product Card 2 */}
        <div className="product-card">
          <div className="image-box">
            <span className="badge">30% off</span>
            <img
              src={image12}
              alt="SilkSkin Serum"
              className="product-img"
            />
          </div>
          <div className="product-info">
            <h4 className="category-text">Skin Care</h4>
            <h3 className="product-name">SilkSkin Serum</h3>
            <div className="rating">⭐ 4.8</div>
            <div className="price">
              <span className="new-price">$48.00</span>
              <span className="old-price">$64.00</span>
            </div>
          </div>
        </div>

        {/* Product Card 3 */}
        <div className="product-card">
          <div className="image-box">
            <span className="badge">30% off</span>
            <img
              src={image13}
              alt="Argan Glow"
              className="product-img"
            />
          </div>
          <div className="product-info">
            <h4 className="category-text">Hair Care</h4>
            <h3 className="product-name">Argan Glow</h3>
            <div className="rating">⭐ 5.0</div>
            <div className="price">
              <span className="new-price">$63.00</span>
              <span className="old-price">$90.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
     
              
                  
        

    <div className="banner-container">
      
      {/* Left Image */}
      <div className="banner-side">
        <img
          src={image14}
          alt="Left Model"
          className="side-img"
        />
      </div>

      {/* Center Content */}
      <div className="banner-content">
        <h3>Special Savings</h3>

        <h1 className="main-title">
          Summer <span className="highlight">Glow Deals</span>
        </h1>

        <p className="offer-text">
          Get 50% off • Limited Time Offer
        </p>

        {/* Timer */}
        

  
    <div className="timer-box">
      <div className="time">
        <h2>{time.days}</h2>
        <span>Days</span>
      </div>

      <span className="colon">:</span>

      <div className="time">
        <h2>{time.hours}</h2>
        <span>Hours</span>
      </div>

      <span className="colon">:</span>

      <div className="time">
        <h2>{time.minutes}</h2>
        <span>Minutes</span>
      </div>

      <span className="colon">:</span>

      <div className="time">
        <h2>{time.seconds}</h2>
        <span>Seconds</span>
      </div>
    </div>
</div>


      {/* Right Image */}
      <div className="banner-side">
        <img
          src={image15}
          alt="Right Model"
          className="side-img"
        />
      </div>

    </div>











    
  <div className="container py-5">
  <div className="row g-4">

    <div className="col-md-6">
      <div className="card product-card p-3">

        <div className="row g-3 align-items-center">

        
          <div className="col-5">
            <div className="product-img">
              <span className="discount-badge">50% OFF</span>
              <img src={image16} alt="" className="img-fluid"/>
            </div>
          </div>

         
          <div className="col-7">
            <small className="text-muted">Body Care</small>

            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-1">Smooth Face Cream</h5>
              <span className="rating">⭐ 4.8</span>
            </div>

            <p className="text-muted small">
            Hydrate and nourish your skin for a soft, radiant glow.
Experience smooth, healthy skin with every application.
            </p>

            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="price">$500.00</span>
                <span className="old-price">$840.00</span>
              </div>
             
            </div>
          </div>

        </div>
      </div>
    </div>

   
    <div className="col-md-6">
      <div className="card product-card p-3">

        <div className="row g-3 align-items-center">

         
          <div className="col-5">
            <div className="product-img">
              <span className="discount-badge">50% OFF</span>
              <img src={image17} alt="" className="img-fluid"/>
            </div>
          </div>

         
          <div className="col-7">
            <small className="text-muted">Body Care</small>

            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-1">Smooth Body Cream</h5>
              <span className="rating">⭐ 4.8</span>
            </div>

            <p className="text-muted small">
              Rich formula that locks in moisture and restores skin smoothness.
Perfect for silky, soft skin you can feel all.
            </p>

            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="price">$500.00</span>
                <span className="old-price">$640.00</span>
              </div>
              
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</div>




<div className="categories">
  <div className="categories-track">
    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>

    {/* duplicate for smooth loop */}
    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>

    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>
    
  </div>
</div>


    


    <div className="testimonial-container">

      {/* Heading */}
      <div className="testimonial-header">
        <h3>Testimonials</h3>
        <h2 className="title">
          Testimonials from{" "}
          <span className="highlight">Our Loyal Customers</span>
        </h2>
      </div>

      {/* Profile Images */}
      <div className="profile-list">
        <img src={image19} className="profile-img small" />
        <img src={image20} className="profile-img small" />
        <img src={image21} className="profile-img active" />
        <img src={image22} className="profile-img small" />
        <img src={image23} className="profile-img small" />
      </div>

      {/* Testimonial Content */}
      <div className="testimonial-content">

        

        <div className="content-box">
          <h3 className="review-title">
            The Best Thing I've Used for My Skin!
          </h3>

          <p className="review-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut.
          </p>

          {/* Rating */}
          <div className="rating">
            ⭐ ⭐ ⭐ ⭐ ⭐ <span>5.0</span>
          </div>

          <h5 className="customer-name">Ashwin</h5>
          <p className="customer-role">Happy Customer</p>
        </div>

        
      </div>

    </div>
  

  






<section class="news-section">
  <div class="container">
    
    <div class="news-header">
      <div>
        <h4>News & Blogs</h4>
        <h2 className="title">
            Our <span className="highlight"> Our Latest Ness</span> & Blogs
          </h2>
      </div>
      <a href="#" class="btn-view">View All Blogs</a>
    </div>

    <div class="news-grid">

  
      <div class="news-card">
        <div class="news-img">
          <img src={image24} alt="Blog 1"/>
        </div>
        <div class="news-content">
          <p class="meta">Jenny • 22 January 2025</p>
          <h3 class="news-title">Your Ultimate Guide to Healthy, Radiant Skin</h3>
          <a href="#" class="read-more">Read More</a>
        </div>
      </div>

      
      <div class="news-card">
        <div class="news-img">
          <img src={image25} alt="Blog 2"/>
        </div>
        <div class="news-content">
          <p class="meta">Epsipa • 21 January 2025</p>
          <h3 class="news-title">The Best Body Care Products for Every Skin Type</h3>
          <a href="#" class="read-more">Read More</a>
        </div>
      </div>

      
      <div class="news-card">
        <div class="news-img">
          <img src={image26} alt="Blog 3"/>
        </div>
        <div class="news-content">
          <p class="meta">Maelina • 20 January 2025</p>
          <h3 class="news-title">Why Sun Protection is Essential for Healthy Skin</h3>
          <a href="#" class="read-more">Read More</a>
        </div>
      </div>

    </div>

  </div>
</section>









          
                  
        

    
<section class="instagram-section">
<div class="container">

    <h5>Follow Us</h5>
    <h2>Follow Us On <span>Instagram</span></h2>

    <div class="insta-grid">

     
        <div class="side-grid">
            <div class="insta-img">
                <img src={image27}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image28}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image29}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image30}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
        </div>

       
        <div class="insta-img center-img">
            <img src={image31}/>
            <div class="overlay"><i class="bi bi-instagram"></i></div>
        </div>

        <div class="side-grid">
            <div class="insta-img">
                <img src={image32}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image33}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image34}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image35}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
        </div>

    </div>

</div>
</section>



<section class="faq-section py-5">
  <div class="container">
<div class="text-center mb-5">
      <p class="subtitle fs-3">FAQ</p>
      <h2 class="title">Question? <span>Look here</span></h2>
    </div>

  
    <div class="accordion faq-accordion" id="faqAccordion">

     
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">
            How can i provide feedback about my experience?
          </button>
        </h2>
        <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            The skin protects the body from bacteria, UV rays, and water loss. It also regulates temperature, allows sensation, and helps in vitamin D production.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
            Can vitamin C help with dark spots?
          </button>
        </h2>
        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes. Vitamin C brightens the skin and reduces pigmentation caused by UV exposure.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq3">
            Are your products eco-friendly and sustainable?
          </button>
        </h2>
        <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            We prioritize eco-friendly materials and sustainable manufacturing practices wherever possible.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq4">
            Do you provide assembly services?
          </button>
        </h2>
        <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, we offer professional installation and assembly services for selected products.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq5">
            What payment methods are accepted?
          </button>
        </h2>
        <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            We accept credit/debit cards, UPI, net banking, and cash on delivery (COD).
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq6">
            Why is sunscreen important?
          </button>
        </h2>
        <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Sunscreen protects the skin from harmful UV rays, preventing sunburn, premature aging, and reducing the risk of skin cancer.
          </div>
        </div>
      </div>

    </div>
  </div>
</section>






<section class="newsletter-section">
<div class="container">

    <h5 className="fs-2">Get Newsletter</h5>

    <h2>
        Subscribe to Our Newsletter to <br/>
        Get <span>Updates</span> on Our <span>Latest</span> Offers
    </h2>

    <p>Get 20% off on your first order just by subscribing to our newsletter</p>

    
    <form class="newsletter-form">
        <input type="email" placeholder="Enter Email Address" required/>
        <br></br>
     <button type="submit">Subscribe</button>
    </form>

</div>
</section>





<footer class="footer-section">
  <div class="container">
    <div class="row">
 <div class="col-md-3 mb-4">
        <h5 class="fw-bold "> GLOWCARE</h5>
        <p>
         Glowly brings you premium skincare and beauty products crafted to  your natural glow.
        </p>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-youtube"></i></a>
        </div>
      </div>

      
      <div class="col-md-2 mb-4">
        <h5>Company</h5>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Blogs</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Career</a></li>
        </ul>
      </div>

  
      <div class="col-md-3 mb-4">
        <h5>Customer Service</h5>
        <ul>
          <li><a href="#">My Account</a></li>
          <li><a href="#">Track Order</a></li>
          <li><a href="#">Return</a></li>
          <li><a href="#">FAQ</a></li>
        </ul>
      </div>

  
      <div class="col-md-3 mb-4">
        <h5>Contact Info</h5>
        <p><i class="fas fa-phone"></i> +91 9360814468</p>
        <p><i class="fas fa-envelope"></i> glowcare@gmail.com.com</p>
        <p><i class="fas fa-map-marker-alt"></i> Anna nagar,Chennai, India</p>
      </div>

    </div>
  </div>
   <div class="footer-bottom">
    <div class="container d-flex justify-content-between flex-wrap">

      <div>
        </div>
        </div>
      </div>
</footer>
















<div className="categories">
  <div className="categories-track">
    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>

    {/* duplicate for smooth loop */}
    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>

    <span>Skin Care</span>
    <span>Makeup</span>
    <span>Hair Care</span>
    <span>Fragrances</span>
    <span>Nail Care</span>
    <span>Body Care</span>
    
  </div>
</div>












    
    </>
  );
}

export default Home;






