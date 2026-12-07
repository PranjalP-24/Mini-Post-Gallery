import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">

        <div className="home-icon">💚</div>

        <h1>Welcome to Our Little Space!</h1>

        <p className="home-subtitle">
          A place to share your thoughts, capture your moments,
          and connect through stories.
        </p>

        <div className="home-card">
          <h2>Share Your World ✨</h2>

          <p>
            Have something on your mind? A beautiful memory,
            a special moment, or just something you want to share?
            This is the place for you!
          </p>

          <p>
            Create your own posts, add pictures, express yourself,
            and revisit all your memories whenever you want.
          </p>

          <div className="home-buttons">
            <Link to="/create-post" className="home-btn create-btn">
              ✍️ Create a Post
            </Link>

            <Link to="/feed" className="home-btn feed-btn">
              🌿 Explore Feed
            </Link>
          </div>
        </div>

        <div className="home-footer">
          Made with 💚 and lots of love by <strong>Pranjal Pandey</strong>
        </div>

      </div>
    </div>
  );
}

export default Home;
