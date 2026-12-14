import { Link } from "react-router-dom";




function Home() {
  const destinations = [
    {
      name: "Bali, Indonesia",
      country: "Indonesia",
      description: "Discover tropical beaches and beautiful island life.",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
      tag: "Tropical Paradise",
    },
    {
      name: "Swiss Alps",
      country: "Switzerland",
      description: "Explore breathtaking mountains and peaceful valleys.",
      image:
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
      tag: "Mountain Escape",
    },
    {
      name: "Paris",
      country: "France",
      description: "Experience romance, culture and iconic architecture.",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
      tag: "City Adventure",
    },
    {
      name: "Maldives",
      country: "Maldives",
      description: "Relax in crystal-clear waters and luxury island resorts.",
      image:
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
      tag: "Beach Holiday",
    },
  ];

  const experiences = [
    {
      icon: "🏝️",
      title: "Beach Holidays",
      description: "Relax beside beautiful beaches and turquoise waters.",
    },
    {
      icon: "🏔️",
      title: "Mountain Adventures",
      description: "Discover mountains, hiking trails and scenic views.",
    },
    {
      icon: "🏙️",
      title: "City Exploration",
      description: "Explore famous cities, cultures and landmarks.",
    },
    {
      icon: "🌿",
      title: "Nature Escapes",
      description: "Reconnect with nature through peaceful getaways.",
    },
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-overlay">

          <div className="hero-content">

            <span className="hero-tag">
              ✈ YOUR JOURNEY STARTS HERE
            </span>

            <h1>
              Explore The World,
              <br />
              <span>Discover Yourself.</span>
            </h1>

            <p>
              Discover extraordinary destinations, experience
              unforgettable adventures and create memories
              that last a lifetime.
            </p>

            <div className="hero-buttons">
              <Link to="/destinations" className="hero-btn">
                Explore Destinations →
              </Link>

              <Link to="/register" className="hero-outline-btn">
                Join Our Community
              </Link>
            </div>

            <div className="hero-note">
              ✦ Discover places. Create memories. Travel more.
            </div>

          </div>

        </div>

      </section>


      {/* STATS SECTION */}

      <section className="stats-section">

        <div className="stat">
          <h2>50+</h2>
          <p>Beautiful Destinations</p>
        </div>

        <div className="stat">
          <h2>100+</h2>
          <p>Travel Experiences</p>
        </div>

        <div className="stat">
          <h2>24/7</h2>
          <p>Travel Inspiration</p>
        </div>

        <div className="stat">
          <h2>100%</h2>
          <p>Adventure Spirit</p>
        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="intro-section">

        <span className="section-label">
          DISCOVER THE WORLD
        </span>

        <h2>
          Your Next Adventure
          <span> Begins Here</span>
        </h2>

        <p>
          Whether you dream of relaxing on tropical beaches,
          exploring majestic mountains or discovering vibrant
          cities, Travel Explorer helps you find inspiration
          for your next unforgettable journey.
        </p>

      </section>


      {/* POPULAR DESTINATIONS */}

      <section className="destination-section">

        <div className="section-heading">

          <div>
            <span className="section-label">
              EXPLORE BEAUTIFUL PLACES
            </span>

            <h2>Popular Destinations</h2>

            <p>
              Find inspiration for your next unforgettable trip.
            </p>
          </div>

          <Link to="/destinations" className="see-all">
            View All Destinations →
          </Link>

        </div>


        <div className="home-destination-grid">

          {destinations.map((place, index) => (

            <div className="home-destination-card" key={index}>

              <div className="destination-image">

                <img
                  src={place.image}
                  alt={place.name}
                />

                <span className="destination-tag">
                  {place.tag}
                </span>

              </div>

              <div className="destination-info">

                <span className="destination-country">
                  📍 {place.country}
                </span>

                <h3>{place.name}</h3>

                <p>{place.description}</p>

                <Link to="/destinations">
                  Explore More →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* EXPERIENCES */}

      <section className="experience-section">

        <div className="intro-section">

          <span className="section-label">
            FIND YOUR EXPERIENCE
          </span>

          <h2>
            Travel Your Way
          </h2>

          <p>
            Every journey is different. Choose the experience
            that inspires you.
          </p>

        </div>


        <div className="experience-grid">

          {experiences.map((item, index) => (

            <div className="experience-card" key={index}>

              <div className="experience-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </section>


      {/* WHY CHOOSE US */}

      <section className="why-section">

        <div className="why-image">

          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200"
            alt="Beautiful mountain lake travel destination"
          />

        </div>

        <div className="why-content">

          <span className="section-label">
            WHY TRAVEL EXPLORER?
          </span>

          <h2>
            Make Every Journey
            <span> Extraordinary</span>
          </h2>

          <p>
            Travel is more than visiting places. It is about
            experiencing new cultures, meeting people and
            creating unforgettable memories.
          </p>

          <div className="why-point">
            <span>✓</span>
            <div>
              <h3>Discover Amazing Places</h3>
              <p>Find beautiful destinations around the world.</p>
            </div>
          </div>

          <div className="why-point">
            <span>✓</span>
            <div>
              <h3>Explore New Experiences</h3>
              <p>Discover adventures and unique travel experiences.</p>
            </div>
          </div>

          <div className="why-point">
            <span>✓</span>
            <div>
              <h3>Create Beautiful Memories</h3>
              <p>Make every journey a special experience.</p>
            </div>
          </div>

          <Link to="/destinations" className="why-btn">
            Start Exploring →
          </Link>

        </div>

      </section>


      {/* TRAVEL QUOTE */}

      <section className="quote-section">

        <div>
          <span>✈</span>

          <h2>
            "The world is waiting.
            <br />
            Your adventure begins today."
          </h2>

          <p>
            Don't just dream about travelling. Discover it.
          </p>

          <Link to="/destinations" className="hero-btn">
            Explore The World →
          </Link>
        </div>

      </section>


      {/* FOOTER */}

      <footer className="home-footer">

        <div className="footer-content">

          <div className="footer-brand">
            <h2>✈ Travel Explorer</h2>

            <p>
              Explore new destinations, discover new
              experiences and make every journey memorable.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <p>Beach Holidays</p>
            <p>Mountain Adventures</p>
            <p>City Exploration</p>
            <p>Nature Escapes</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 Travel Explorer. All Rights Reserved.
          Made for people who love travelling. ✈
        </div>

      </footer>

    </div>
  );
}

export default Home;
