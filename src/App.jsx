
import { useState } from "react";
import "./App.css";
import dearcomrade from "./assets/images/dearcomrade.jpg";
import premam from "./assets/images/premam.webp";
import jersey from "./assets/images/jersey.jpg";
import soorarai from "./assets/images/soorarai.jpg";
import strangerthings from "./assets/images/strangerthings.jpg";
import wednesday from "./assets/images/wednesday.jpg";
import moneyheist from "./assets/images/moneyheist.jpg";
import squidgame from "./assets/images/squidgame.jpg";

const trendingMovies = [
  { image: dearcomrade, title: "Dear Comrade", tag: "Drama" },
  { image: premam, title: "Premam", tag: "Romance" },
  { image: jersey, title: "Jersey", tag: "Sports" },
  { image: soorarai, title: "Soorarai Potru", tag: "Inspirational" },
  
];

const trendingShows = [
  { image: strangerthings, title: "Stranger Things", tag: "Sci-Fi" },
  { image: wednesday, title: "Wednesday", tag: "Mystery" },
  { image: moneyheist, title: "Money Heist", tag: "Thriller" },
  { image: squidgame, title: "Squid Game", tag: "Action" },
];

const plans = [
  {
    name: "Mobile",
    price: "$7.99",
    quality: "720p",
    devices: "1 screen",
    text: "Perfect for solo streaming on the go.",
  },
  {
    name: "Standard",
    price: "$12.99",
    quality: "1080p",
    devices: "2 screens",
    text: "Great for shared viewing at home.",
    featured: true,
  },
  {
    name: "Premium",
    price: "$19.99",
    quality: "4K + HDR",
    devices: "4 screens",
    text: "Best for families and movie lovers.",
  },
];

function App() {
  const [selectedPlan, setSelectedPlan] = useState("Standard");
  const [currentPage, setCurrentPage] = useState("signin");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showSubscribeForm, setShowSubscribeForm] = useState(false);
  const [subscribeData, setSubscribeData] = useState({
    name: "",
    email: "",
    phone: "",
    paymentMode: "",
  });
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [subscriptionError, setSubscriptionError] = useState("");

  const handleSubscribeChange = (event) => {
    const { name, value } = event.target;
    setSubscribeData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubscribeSubmit = (event) => {
    event.preventDefault();

    if (!subscribeData.name || !subscribeData.email || !subscribeData.phone || !subscribeData.paymentMode) {
      setSubscriptionError("Please fill in all the fields before confirming your subscription.");
      setSubscriptionMessage("");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscribeData.email)) {
      setSubscriptionError("Please enter a valid email address.");
      setSubscriptionMessage("");
      return;
    }

    setSubscriptionError("");
    setSubscriptionMessage(
      `Thanks ${subscribeData.name}! Your ${selectedPlan} subscription is being processed using ${subscribeData.paymentMode}.`
    );
    setShowSubscribeForm(false);
    setSubscribeData({ name: "", email: "", phone: "", paymentMode: "" });
  };

  if (currentPage === "signin") {
    return (
      <SignInPage
        onSuccess={() => {
          setIsSignedIn(true);
          setCurrentPage("home");
        }}
      />
    );
  }

  if (currentPage === "movies") {
    return (
      <MoviesPage
        onBack={() => setCurrentPage("home")}
        onNavigate={(page) => setCurrentPage(page)}
      />
    );
  }

  if (currentPage === "shows") {
    return (
      <ShowsPage
        onBack={() => setCurrentPage("home")}
        onNavigate={(page) => setCurrentPage(page)}
      />
    );
  }

  if (currentPage === "plans") {
    return (
      <PlansPage
        onBack={() => setCurrentPage("home")}
        onNavigate={(page) => setCurrentPage(page)}
      />
    );
  }

  return (
    <div className="page-shell">
      <header className="top-nav">
        <div className="container nav-inner">
          <a className="brand" href="#home">
            NETFLIX
          </a>
          <nav className="nav-links">
            <button className="nav-link-btn" onClick={() => setCurrentPage("home")}>Home</button>
            <button className="nav-link-btn" onClick={() => setCurrentPage("movies")}>Movies</button>
            <button className="nav-link-btn" onClick={() => setCurrentPage("shows")}>TV Shows</button>
            <button className="nav-link-btn" onClick={() => setCurrentPage("plans")}>Plans</button>
          </nav>
          <button
            className="nav-btn"
            onClick={() => {
              setIsSignedIn(false);
              setCurrentPage("signin");
            }}
          >
            {isSignedIn ? "Sign Out" : "Sign In"}
          </button>
        </div>
      </header>

      <section
        className="hero-section"
        id="home"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.85)), url(${dearcomrade})`,
        }}
      >
        <div className="container hero-content">
          <span className="eyebrow">Now Streaming</span>
          <h1>Unlimited movies, TV shows, and more.</h1>
          <p>Watch anywhere. Cancel anytime.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#plans">
              Start Watching
            </a>
            <a className="btn btn-outline" href="#movies">
              Browse Library
            </a>
          </div>
        </div>
      </section>

      <section className="feature-strip">
        <div className="container feature-grid">
          <div>
            <h3>4K Quality</h3>
            <p>Enjoy stunning detail on supported devices.</p>
          </div>
          <div>
            <h3>Offline Downloads</h3>
            <p>Save your favorites and watch later.</p>
          </div>
          <div>
            <h3>Family Friendly</h3>
            <p>Profiles and parental controls for every age.</p>
          </div>
        </div>
      </section>

      <section className="content-section" id="movies">
        <div className="container">
          <div className="section-header">
            <h2>Trending Movies</h2>
            <span>See more</span>
          </div>
          <div className="card-row">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.title} image={movie.image} title={movie.title} tag={movie.tag} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="shows">
        <div className="container">
          <div className="section-header">
            <h2>Popular TV Shows</h2>
            <span>Trending now</span>
          </div>
          <div className="card-row">
            {trendingShows.map((show) => (
              <MovieCard key={show.title} image={show.image} title={show.title} tag={show.tag} />
            ))}
          </div>
        </div>
      </section>

      <section className="subscription-section" id="plans">
        <div className="container">
          <div className="section-header subscription-header">
            <h2>Choose Your Plan</h2>
          </div>
          <div className="plans-grid">
            {plans.map((plan) => (
              <button
                type="button"
                key={plan.name}
                className={`plan-card ${plan.featured ? "featured" : ""} ${selectedPlan === plan.name ? "active" : ""}`}
                onClick={() => setSelectedPlan(plan.name)}
              >
                {plan.featured && <span className="badge">Most Popular</span>}
                <h3>{plan.name}</h3>
                <p className="plan-price">{plan.price}</p>
                <p>{plan.quality}</p>
                <p>{plan.devices}</p>
                <span className="plan-text">{plan.text}</span>
              </button>
            ))}
          </div>
          <div className="plan-summary">
            <p>
              Selected plan: <strong>{selectedPlan}</strong>
            </p>
            <button className="btn btn-primary" onClick={() => setShowSubscribeForm(true)}>
              Subscribe Now
            </button>
          </div>
          {subscriptionMessage && <p className="subscription-success">{subscriptionMessage}</p>}
        </div>
      </section>

      {showSubscribeForm && (
        <div className="subscribe-overlay">
          <div className="subscribe-modal">
            <h3>Subscribe to {selectedPlan}</h3>
            <form className="subscribe-form" onSubmit={handleSubscribeSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={subscribeData.name}
                onChange={handleSubscribeChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={subscribeData.email}
                onChange={handleSubscribeChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={subscribeData.phone}
                onChange={handleSubscribeChange}
              />
              <select
                name="paymentMode"
                value={subscribeData.paymentMode}
                onChange={handleSubscribeChange}
              >
                <option value="">Select Payment Mode</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="UPI">UPI</option>
                <option value="PayPal">PayPal</option>
              </select>
              {subscriptionError && <p className="subscription-error">{subscriptionError}</p>}
              <div className="subscribe-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setShowSubscribeForm(false);
                    setSubscriptionError("");
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Confirm Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="container footer-content">
          <p>Questions? Call 1-800-123-4567</p>
          <p>© 2026 Netflix Clone</p>
        </div>
      </footer>
    </div>
  );
}

function SignInPage({ onSuccess }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSuccess();
  };

  return (
    <div className="page-shell signin-page">
      <header className="top-nav sign-nav">
        <div className="container nav-inner">
          <a className="brand" href="#home">
            NETFLIX
          </a>
        </div>
      </header>

      <section className="signin-section">
        <div className="signin-card">
          <h2>Sign In</h2>
          <form className="signin-form" onSubmit={handleSubmit}>
            <input type="email" placeholder="Email or phone number" />
            <input type="password" placeholder="Password" />
            <div className="signin-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#">Need help?</a>
            </div>
            <button type="submit" className="btn btn-primary signin-submit">
              Sign In
            </button>
          </form>
          <p className="signin-footer">
            New to Netflix? <span>Sign up now</span>
          </p>
        </div>
      </section>
    </div>
  );
}

function MoviesPage({ onBack, onNavigate }) {
  return (
    <div className="page-shell">
      <header className="top-nav">
        <div className="container nav-inner">
          <button className="brand-btn" onClick={onBack}>NETFLIX</button>
          <nav className="nav-links">
            <button className="nav-link-btn" onClick={() => onNavigate("home")}>Home</button>
            <button className="nav-link-btn" onClick={() => onNavigate("movies")}>Movies</button>
            <button className="nav-link-btn" onClick={() => onNavigate("shows")}>TV Shows</button>
            <button className="nav-link-btn" onClick={() => onNavigate("plans")}>Plans</button>
          </nav>
          <button className="nav-btn" onClick={onBack}>Back</button>
        </div>
      </header>
      <section className="content-section">
        <div className="container">
          <h2 className="page-title">Movies</h2>
          <div className="card-row">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.title} image={movie.image} title={movie.title} tag={movie.tag} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ShowsPage({ onBack, onNavigate }) {
  return (
    <div className="page-shell">
      <header className="top-nav">
        <div className="container nav-inner">
          <button className="brand-btn" onClick={onBack}>NETFLIX</button>
          <nav className="nav-links">
            <button className="nav-link-btn" onClick={() => onNavigate("home")}>Home</button>
            <button className="nav-link-btn" onClick={() => onNavigate("movies")}>Movies</button>
            <button className="nav-link-btn" onClick={() => onNavigate("shows")}>TV Shows</button>
            <button className="nav-link-btn" onClick={() => onNavigate("plans")}>Plans</button>
          </nav>
          <button className="nav-btn" onClick={onBack}>Back</button>
        </div>
      </header>
      <section className="content-section">
        <div className="container">
          <h2 className="page-title">TV Shows</h2>
          <div className="card-row">
            {trendingShows.map((show) => (
              <MovieCard key={show.title} image={show.image} title={show.title} tag={show.tag} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function PlansPage({ onBack, onNavigate }) {
  const [selectedPlan, setSelectedPlan] = useState("Standard");
  const [showSubscribeForm, setShowSubscribeForm] = useState(false);
  const [subscribeData, setSubscribeData] = useState({
    name: "",
    email: "",
    phone: "",
    paymentMode: "",
  });
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [subscriptionError, setSubscriptionError] = useState("");

  const handleSubscribeChange = (event) => {
    const { name, value } = event.target;
    setSubscribeData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubscribeSubmit = (event) => {
    event.preventDefault();

    if (!subscribeData.name || !subscribeData.email || !subscribeData.phone || !subscribeData.paymentMode) {
      setSubscriptionError("Please fill in all the fields before confirming your subscription.");
      setSubscriptionMessage("");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscribeData.email)) {
      setSubscriptionError("Please enter a valid email address.");
      setSubscriptionMessage("");
      return;
    }

    setSubscriptionError("");
    setSubscriptionMessage(
      `Thanks ${subscribeData.name}! Your ${selectedPlan} subscription is being processed using ${subscribeData.paymentMode}.`
    );
    setShowSubscribeForm(false);
    setSubscribeData({ name: "", email: "", phone: "", paymentMode: "" });
  };

  return (
    <div className="page-shell">
      <header className="top-nav">
        <div className="container nav-inner">
          <button className="brand-btn" onClick={onBack}>NETFLIX</button>
          <nav className="nav-links">
            <button className="nav-link-btn" onClick={() => onNavigate("home")}>Home</button>
            <button className="nav-link-btn" onClick={() => onNavigate("movies")}>Movies</button>
            <button className="nav-link-btn" onClick={() => onNavigate("shows")}>TV Shows</button>
            <button className="nav-link-btn" onClick={() => onNavigate("plans")}>Plans</button>
          </nav>
          <button className="nav-btn" onClick={onBack}>Back</button>
        </div>
      </header>
      <section className="subscription-section">
        <div className="container">
          <h2 className="page-title">Plans</h2>
          <div className="plans-grid">
            {plans.map((plan) => (
              <button
                type="button"
                key={plan.name}
                className={`plan-card ${plan.featured ? "featured" : ""} ${selectedPlan === plan.name ? "active" : ""}`}
                onClick={() => setSelectedPlan(plan.name)}
              >
                {plan.featured && <span className="badge">Most Popular</span>}
                <h3>{plan.name}</h3>
                <p className="plan-price">{plan.price}</p>
                <p>{plan.quality}</p>
                <p>{plan.devices}</p>
                <span className="plan-text">{plan.text}</span>
              </button>
            ))}
          </div>
          <div className="plan-summary">
            <p>
              Selected plan: <strong>{selectedPlan}</strong>
            </p>
            <button className="btn btn-primary" onClick={() => setShowSubscribeForm(true)}>
              Subscribe Now
            </button>
          </div>
          {subscriptionMessage && <p className="subscription-success">{subscriptionMessage}</p>}
        </div>
      </section>

      {showSubscribeForm && (
        <div className="subscribe-overlay">
          <div className="subscribe-modal">
            <h3>Subscribe to {selectedPlan}</h3>
            <form className="subscribe-form" onSubmit={handleSubscribeSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={subscribeData.name}
                onChange={handleSubscribeChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={subscribeData.email}
                onChange={handleSubscribeChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={subscribeData.phone}
                onChange={handleSubscribeChange}
              />
              <select
                name="paymentMode"
                value={subscribeData.paymentMode}
                onChange={handleSubscribeChange}
              >
                <option value="">Select Payment Mode</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="UPI">UPI</option>
                <option value="PayPal">PayPal</option>
              </select>
              {subscriptionError && <p className="subscription-error">{subscriptionError}</p>}
              <div className="subscribe-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setShowSubscribeForm(false);
                    setSubscriptionError("");
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Confirm Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function MovieCard({ image, title, tag }) {
  return (
    <article className="movie-card">
      <img src={image} alt={title} />
      <div className="movie-card-body">
        <span>{tag}</span>
        <h4>{title}</h4>
      </div>
    </article>
  );
}

export default App;

