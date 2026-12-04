import Navbar from "./navbar.jsx";
import { useState, useEffect } from "react";

import {
  Camera,
  ArrowRight,
  ArrowUp,
  Play,
  MapPin,
  Phone,
  Mail,
  Heart,
  CheckCircle2,
  MessageCircle,
  ChevronUp
} from "lucide-react";

const WHATSAPP_NUMBER = "919791281222";

const services = [
  {
    number: "01",
    title: " Photography",
    description:
      "Beautifully capturing every emotion, smile and special moment of your wedding day.",
  },
  {
    number: "02",
    title: "Cinematic Films",
    description:
      "Creative cinematic films that bring your precious memories back to life.",
  },
  {
    number: "03",
    title: "Pre-Wedding Shoots",
    description:
      "Unique and romantic photoshoots that tell your love story.",
  },
  {
    number: "04",
    title: "Drone Photography",
    description:
      "Amazing aerial photographs and videos from a different perspective.",
  },
];

const galleryImages = [
  { image: "/images/wedding.webp", title: "Wedding Moments", category: "Wedding" },
  { image: "/images/wedding2.webp", title: "Beautiful Memories", category: "Wedding" },
  { image: "/images/prewedding.webp", title: "Pre-Wedding", category: "Pre-Wedding" },
  { image: "/images/birthday.webp", title: "Birthday Photography", category: "Birthday" },
  { image: "/images/candid.webp", title: "Candid Photography", category: "Candid" },
  { image: "/images/drone.webp", title: "Drone Photography", category: "Drone" },
];

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isSlideshow, setIsSlideshow] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  const [showBackToTop, setShowBackToTop] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setShowBackToTop(window.scrollY > 400);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

useEffect(() => {
  const timer = setTimeout(() => {
    setIsLoading(false);
  }, 1800);

  return () => clearTimeout(timer);
}, []);


  // CLOSE LIGHTBOX WITH ESCAPE KEY
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
        setIsSlideshow(false);
      }

      if (!selectedImage) return;

      const index = galleryImages.findIndex(
        (item) => item.image === selectedImage.image
      );

      if (event.key === "ArrowRight") {
        setSelectedImage(
          galleryImages[(index + 1) % galleryImages.length]
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage(
          galleryImages[
            (index - 1 + galleryImages.length) % galleryImages.length
          ]
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  // AUTOMATIC SLIDESHOW
  useEffect(() => {
    if (!isSlideshow || !selectedImage) return;

    const timer = window.setTimeout(() => {
      setSelectedImage((current) => {
        if (!current) return null;

        const index = galleryImages.findIndex(
          (item) => item.image === current.image
        );

        return galleryImages[
          (index + 1) % galleryImages.length
        ];
      });
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [isSlideshow, selectedImage]);

  // WHATSAPP BOOKING FORM
  
          

function handleBooking(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const name = data.get("name")?.trim();
  const phone = data.get("phone")?.trim();
  const service = data.get("service");
  const packageName = data.get("package");
  const date = data.get("date");
  const location = data.get("location")?.trim();
  const guests = data.get("guests");
  const message = data.get("message")?.trim();

  const whatsappDigits = "919791281222";

  if (!name || !phone || !service || !packageName ||
      !date || !location || !guests) {
    alert("Please complete all required fields.");
    return;
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phoneDigits.length !== 10) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  const bookingMessage = `
Hello Sai Studio!

New Photography Booking Enquiry

Name: ${name}
Phone: ${phone}
Service: ${service}
Package: ${packageName}
Event Date: ${date}
Event Location: ${location}
Number of Guests: ${guests}

Additional Details:
${message || "No additional message"}

Please share your availability and pricing.
  `;

  const whatsappURL =
    `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(bookingMessage)}`;

  alert("Your booking enquiry is ready! WhatsApp will open now.");
  window.open(whatsappURL, "_blank");

}


return (
  <div className="website">

    {isLoading && (
      <div className="loader-screen">
        <div className="loader-ring"></div>
        <h2>SAI STUDIO</h2>
        <p>Capturing Beautiful Moments</p>
      </div>
    )}


      {/* NAVBAR */}
      <Navbar />


      

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            PHOTOGRAPHY • CINEMATIC FILMS • DRONE
          </p>

          <h1>
  Wedding & Event
  <br />
  <span>Photography in Uthangarai.</span>
</h1>

          


          <p className="hero-description">
            Capturing your beautiful moments and turning them into
            timeless memories. Let us tell your story through our lens.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore Services <ArrowRight size={18} />
            </a>

            <a href="#gallery" className="secondary-btn">
              <Play size={17} /> View Gallery
            </a>
          </div>

          <p className="location">
            <MapPin size={15} />
            Uthangarai, Krishnagiri, Tamil Nadu
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section-padding" id="services">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Our Services</h2>
          <p>
            Creating beautiful memories through photography and
            cinematic storytelling.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>

              <div className="service-icon">
                <Camera size={27} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <a href="#contact" className="service-link">
                Enquire Now <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* PHOTOGRAPHY PACKAGES */}
      <section className="packages section-padding" id="packages">
        <div className="section-heading">
          <p className="eyebrow">OUR PACKAGES</p>
          <h2>Choose Your Experience</h2>
          <p>
            Beautiful photography experiences designed for your special moments.
          </p>
        </div>

        <div className="package-grid">
          <div className="package-card">
            <p className="package-label">ESSENTIAL</p>
            <h3>Basic Package</h3>
            <p className="package-description">
              Perfect for small celebrations and intimate events.
            </p>

            <ul>
              <li><CheckCircle2 size={18} /> Photography coverage</li>
              <li><CheckCircle2 size={18} /> Edited photographs</li>
              <li><CheckCircle2 size={18} /> Digital photo delivery</li>
            </ul>

            <a href="#contact" className="package-btn">
              Get a Quote <ArrowRight size={17} />
            </a>
          </div>

          <div className="package-card featured-package">
            <p className="package-label">MOST POPULAR</p>
            <h3>Premium Package</h3>
            <p className="package-description">
              A complete experience for your unforgettable celebrations.
            </p>

            <ul>
              <li><CheckCircle2 size={18} /> Photography coverage</li>
              <li><CheckCircle2 size={18} /> Cinematic video</li>
              <li><CheckCircle2 size={18} /> Professional editing</li>
              <li><CheckCircle2 size={18} /> Digital photo delivery</li>
            </ul>

            <a href="#contact" className="package-btn">
              Get a Quote <ArrowRight size={17} />
            </a>
          </div>

          <div className="package-card">
            <p className="package-label">LUXURY</p>
            <h3>Luxury Package</h3>
            <p className="package-description">
              A premium memory-making experience for grand celebrations.
            </p>

            <ul>
              <li><CheckCircle2 size={18} /> Photography coverage</li>
              <li><CheckCircle2 size={18} /> Cinematic video</li>
              <li><CheckCircle2 size={18} /> Drone coverage</li>
              <li><CheckCircle2 size={18} /> Premium album option</li>
              <li><CheckCircle2 size={18} /> Professional editing</li>
            </ul>

            <a href="#contact" className="package-btn">
              Get a Quote <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section-padding" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">OUR PORTFOLIO</p>
          <h2>Moments We Captured</h2>
          <p>
            A collection of stories, emotions and unforgettable memories.
          </p>
        </div>


        <div className="gallery-filters">
  {["All", "Wedding", "Pre-Wedding", "Birthday", "Candid", "Drone"].map((category) => (
    <button
      key={category}
      className={activeCategory === category ? "active" : ""}
      onClick={() => setActiveCategory(category)}
    >
      {category}
    </button>
  ))}
</div>




        <div className="gallery-grid">
            {galleryImages
  .filter(item => activeCategory === "All" || item.category === activeCategory)
  .map((item, index) => (

            <div
  className="gallery-card"
  key={item.image}
  role="button"
  tabIndex={0}
  aria-label={`View ${item.title}`}
  onClick={() => {
    setIsSlideshow(false);
    setSelectedImage(item);
  }}
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsSlideshow(false);
      setSelectedImage(item);
    }
  }}
  style={{ cursor: "pointer" }}
>


        <img
          src={item.image}
  alt={item.title}
  loading="lazy"
  decoding="async"
/>

         <div className="gallery-overlay">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SINGLE LIGHTBOX */}
      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => {
            setIsSlideshow(false);
            setSelectedImage(null);
          }}
        >
          {/* CLOSE BUTTON */}
          <button
            className="lightbox-close"
            onClick={(event) => {
              event.stopPropagation();
              setIsSlideshow(false);
              setSelectedImage(null);
            }}
            aria-label="Close image"
          >
            ×
          </button>

          {/* PREVIOUS BUTTON */}
          <button
            className="lightbox-nav lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();

              const index = galleryImages.findIndex(
                (item) => item.image === selectedImage.image
              );

              setSelectedImage(
                galleryImages[
                  (index - 1 + galleryImages.length) % galleryImages.length
                ]
              );
            }}
            aria-label="Previous image"
          >
            ❮
          </button>

          {/* SELECTED PHOTO */}
          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          {/* NEXT BUTTON */}
          <button
            className="lightbox-nav lightbox-next"
            onClick={(event) => {
              event.stopPropagation();

              const index = galleryImages.findIndex(
                (item) => item.image === selectedImage.image
              );

              setSelectedImage(
                galleryImages[(index + 1) % galleryImages.length]
              );
            }}
            aria-label="Next image"
          >
            ❯
          </button>

          {/* SLIDESHOW BUTTON */}
          <button
            className="slideshow-btn"
            onClick={(event) => {
              event.stopPropagation();
              setIsSlideshow((value) => !value);
            }}
          >
            {isSlideshow ? "Pause Slideshow" : "Start Slideshow"}
          </button>

          <h3>{selectedImage.title}</h3>
        </div>
      )}

      {/* CUSTOMER TESTIMONIALS */}
      <section className="testimonials section-padding" id="testimonials">
        <div className="section-heading">
          <p className="eyebrow">CUSTOMER EXPERIENCES</p>
          <h2>Words That Matter</h2>
          <p>
            Every beautiful memory begins with trust.
            Here's what our customers have to say.
          </p>
        </div>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-review">
              Add your first customer's genuine feedback about
              their experience with Sai Studio here.
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">C1</div>
              <div>
                <h3>Customer Name</h3>
                <span>Wedding Photography</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-review">
              Add genuine feedback about the photography,
              service and memorable moments captured.
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">C2</div>
              <div>
                <h3>Customer Name</h3>
                <span>Pre-Wedding Shoot</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-review">
              Add a real customer review describing their
              experience with Sai Studio.
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">C3</div>
              <div>
                <h3>Customer Name</h3>
                <span>Event Photography</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us section-padding">
        <div className="why-us-content">
          <p className="eyebrow">WHY SAI STUDIO</p>

          <h2>
            We Don't Just Take Photos.
            <br />
            <span>We Capture Feelings.</span>
          </h2>

          <p>
            Every moment deserves to be remembered. We focus on the
            little details, genuine emotions and beautiful stories
            behind every celebration.
          </p>

          <div className="why-list">
            <div>
              <CheckCircle2 size={20} />
              Creative Photography
            </div>

            <div>
              <CheckCircle2 size={20} />
              Professional Editing
            </div>

            <div>
              <CheckCircle2 size={20} />
              Attention to Every Detail
            </div>

            <div>
              <CheckCircle2 size={20} />
              Memories That Last Forever
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
<section className="testimonials-section" id="testimonials">

  <div className="testimonials-heading">
    <span>CLIENT EXPERIENCES</span>
    <h2>Words That Matter</h2>
    <p>Every memory we capture is special to us.</p>
  </div>

  <div className="testimonials-grid">

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "The photographs captured our special moments beautifully.
        We loved the creativity and attention to detail."
      </p>
      <h3>Happy Client</h3>
      <span>Wedding Photography</span>
    </div>

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "A wonderful photography experience. The pictures helped
        us preserve beautiful memories of our celebration."
      </p>
      <h3>Happy Client</h3>
      <span>Event Photography</span>
    </div>

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "Professional service and beautiful photography.
        We are happy with the memories captured."
      </p>
      <h3>Happy Client</h3>
      <span>Portrait Photography</span>
    </div>

  </div>
</section>

      {/* WHY CHOOSE SAI STUDIO */}
<section className="why-us-section" id="why-us">
  <div className="why-us-heading">
    <span>THE SAI STUDIO EXPERIENCE</span>
    <h2>Why Choose Sai Studio?</h2>
    <p>
      Every special moment deserves to be remembered beautifully.
    </p>
  </div>

  <div className="why-us-grid">

    <div className="why-us-card">
      <span>01</span>
      <h3>Creative Photography</h3>
      <p>
        We focus on capturing beautiful moments with creativity
        and attention to detail.
      </p>
    </div>

    <div className="why-us-card">
      <span>02</span>
      <h3>Personal Attention</h3>
      <p>
        We understand your event requirements and work to capture
        the moments that matter to you.
      </p>
    </div>

    <div className="why-us-card">
      <span>03</span>
      <h3>Multiple Services</h3>
      <p>
        From weddings and birthdays to candid and drone photography,
        explore our photography services.
      </p>
    </div>

    <div className="why-us-card">
      <span>04</span>
      <h3>Memories That Last</h3>
      <p>
        Our goal is to turn your special occasions into memories
        you can revisit for years.
      </p>
    </div>

  </div>
</section>

      {/* FAQ SECTION */}
      <section className="faq-section section-padding" id="faq">
        <div className="section-heading">
          <p className="eyebrow">GOT QUESTIONS?</p>
          <h2>Frequently Asked Questions</h2>
          <p>
            Here are some answers to help you plan your special moments.
          </p>
        </div>

        <div className="faq-container">
          <details className="faq-item">
            <summary>How can I book Sai Studio?</summary>
            <p>
              You can submit the booking enquiry form on our website.
              We will contact you through WhatsApp.
            </p>
          </details>

          <details className="faq-item">
            <summary>How much do your photography packages cost?</summary>
            <p>
              Pricing depends on the event, location and services required.
              Contact us for a customised quotation.
            </p>
          </details>

          <details className="faq-item">
            <summary>Do you provide wedding and pre-wedding photography?</summary>
            <p>
              Yes. We offer wedding photography and pre-wedding
              photography services.
            </p>
          </details>

          <details className="faq-item">
            <summary>Do you provide cinematic video and drone services?</summary>
            <p>
              Yes. Cinematic films and drone photography can be
              discussed when selecting your package.
            </p>
          </details>

          <details className="faq-item">
            <summary>How can I receive my photographs?</summary>
            <p>
              Digital photo delivery can be arranged. Please contact
              us to discuss delivery details and timelines.
            </p>
          </details>
        </div>
      </section>

      {/* CONTACT AND BOOKING FORM */}
      <section className="contact section-padding" id="contact">
        <div className="contact-content">
          <p className="eyebrow">LET'S CREATE SOMETHING BEAUTIFUL</p>

          <h2>Your Story Deserves To Be Captured.</h2>

          <p>
            Planning a wedding, special event or photoshoot?
            Send us your details and let's make it memorable.
          </p>

        

          
<form className="booking-form" onSubmit={handleBooking}>
  <div className="form-row">
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
    />

    <input
  type="tel"
  name="phone"
  placeholder="10-digit Phone Number"
  inputMode="numeric"
  pattern="[0-9]{10}"
  maxLength={10}
  title="Please enter a valid 10-digit mobile number"
  required
/>
  </div>

  <label htmlFor="booking-service">Photography Service</label>
  <select id="booking-service" name="service" required defaultValue="">
    <option value="" disabled>Select Photography Service</option>
    <option value="Wedding Photography">Wedding Photography</option>
    <option value="Cinematic Films">Cinematic Films</option>
    <option value="Pre-Wedding Shoots">Pre-Wedding Shoots</option>
    <option value="Drone Photography">Drone Photography</option>
    <option value="Other Events">Other Events</option>
  </select>

  <label htmlFor="booking-package">Choose Package</label>
  <select id="booking-package" name="package" required defaultValue="">
    <option value="" disabled>Select Your Package</option>
    <option value="Basic Package">Basic Package</option>
    <option value="Premium Package">Premium Package</option>
    <option value="Luxury Package">Luxury Package</option>
    <option value="Custom Package">Custom Package</option>
  </select>

  <label htmlFor="booking-date">Preferred Event Date</label>
<input
  type="date"
  id="booking-date"
  name="date"
  min={
    new Date(
      Date.now() - new Date().getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10)
  }
  required
/>
  <input
    type="text"
    name="location"
    placeholder="Event Location / Venue"
    required
  />

  <select name="guests" defaultValue="" required>
  <option value="" disabled>Select Number of Guests</option>
  <option value="Below 100">Below 100</option>
  <option value="100–300">100–300</option>
  <option value="300–500">300–500</option>
  <option value="500–1000">500–1000</option>
  <option value="Above 1000">Above 1000</option>
</select>

  <textarea
    name="message"
    placeholder="Tell us about your event..."
    rows="5"
  />

  <button type="submit" className="primary-btn">
    Send Booking Enquiry <ArrowRight size={18} />
  </button>
</form>




          <p className="contact-note">
            Your enquiry will open directly in WhatsApp.
          </p>

         <div className="contact-details">

  <div>
    <MapPin size={19} />
    <a
  href="https://www.google.com/maps/search/?api=1&query=Sai+Studio+Uthangarai+Krishnagiri"
  target="_blank"
  rel="noopener noreferrer"
>
  Uthangarai, Krishnagiri, Tamil Nadu
</a>
  </div>

  <div>
    <Phone size={19} />
    <a href="tel:+919791281222">
      +91 9791281222
    </a>
  </div>

  <div>
    <MessageCircle size={19} />
    <a
      href="https://wa.me/919791281222"
      target="_blank"
      rel="noopener noreferrer"
    >
      Chat with us on WhatsApp
    </a>
  </div>

  <div>
    <Camera size={19} />
    <a
      href="https://www.instagram.com/sai_studios_utg/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Follow us on Instagram
    </a>
  </div>

</div>
        </div>
      </section>

      {/* GOOGLE MAP LOCATION */}
      <section className="map-section section-padding" id="location">
        <div className="section-heading">
          <p className="eyebrow">COME VISIT US</p>
          <h2>Find Our Studio</h2>
          <p>
            Visit Sai Studio in Uthangarai, Krishnagiri, Tamil Nadu.
          </p>
        </div>

        <div className="map-container">
          <iframe
            title="Sai Studio location in Uthangarai"
            src="https://www.google.com/maps?q=Uthangarai,+Krishnagiri,+Tamil+Nadu&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          className="map-link"
          href="https://www.google.com/maps/search/?api=1&query=Uthangarai%2C+Krishnagiri%2C+Tamil+Nadu"
          target="_blank"
          rel="noreferrer"
        >
          Get Directions <ArrowRight size={17} />
        </a>
      </section>

      {/* INSTAGRAM SECTION */}
      <section className="instagram-section section-padding" id="instagram">
        <div className="instagram-content">
          <p className="eyebrow">FOLLOW OUR JOURNEY</p>

          <h2>Find Us On Instagram</h2>

          <p>
            Follow Sai Studio for beautiful wedding photographs,
            cinematic films and unforgettable memories.
          </p>

          <a
            href="https://www.instagram.com/sai_studios_utg/"
            target="_blank"
            rel="noreferrer"
            className="instagram-btn"
          >
            <Camera size={20} />
            Follow Sai Studio
            <ArrowRight size={18} />
          </a>
        </div>
      </section>


      {/* BACK TO TOP BUTTON */}
<a
  href="#home"
  className="back-to-top"
  aria-label="Back to top"
>
  <ArrowUp size={22} />
</a>

     {/* FAQ SECTION */}
<section className="faq-section" id="faq">
  <div className="section-heading">
    <span>HAVE QUESTIONS?</span>
    <h2>Frequently Asked Questions</h2>
    <p>Everything you need to know before booking with Sai Studio.</p>
  </div>

  <div className="faq-container">
    <details>
      <summary>How can I book Sai Studio?</summary>
      <p>You can book through our website booking form or contact us directly on WhatsApp.</p>
    </details>

    <details>
      <summary>What photography services do you offer?</summary>
      <p>We offer wedding, pre-wedding, birthday, candid and drone photography services.</p>
    </details>

    <details>
      <summary>Can I customize my photography package?</summary>
      <p>Yes. Contact us with your event details and we can discuss a package that suits your requirements.</p>
    </details>

    <details>
      <summary>When will I receive my photographs?</summary>
      <p>Delivery time depends on the event and editing requirements. Please confirm the timeline when booking.</p>
    </details>

    <details>
      <summary>Where is Sai Studio located?</summary>
      <p>We are based in Uthangarai, Krishnagiri, Tamil Nadu.</p>
    </details>
  </div>
</section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          <Camera size={24} />
          <span>SAI STUDIO</span>
        </a>

        <p>
          Made with <Heart size={14} /> for beautiful memories.
        </p>

        <p>© {new Date().getFullYear()} Sai Studio. All rights reserved.</p>
      </footer>



      {/* FLOATING INSTAGRAM BUTTON */}
<a
  href="https://www.instagram.com/sai_studios_utg/"
  className="instagram-float"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Follow Sai Studio on Instagram"
>
  <Camera size={25} />
</a>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sai Studio on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {showBackToTop && (
  <button
    className="back-to-top"
    onClick={scrollToTop}
    aria-label="Back to top"
  >
    <ChevronUp size={22} />
  </button>
)}


    </div>
  );
}

export default App;
