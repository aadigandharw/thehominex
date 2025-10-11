// Homespace.jsx
import React, { useState } from "react";
import "./Homespace.css";

const samplePosts = [
  {
    id: 1,
    author: "Aditya Gandharv",
    role: "Homeowner",
    avatar: "../../pages/images/Roshan Gandharv.jpg", // replace with your path
    image: "/images/living-room-1.jpg",
    text: "Transformed our living room with a cozy and modern design.",
    likes: 24,
    comments: 3,
  },
  {
    id: 2,
    author: "Shreya Gupta",
    role: "Contractor",
    avatar: "/images/avatar-shreya.jpg",
    image: "/images/living-room-2.jpg",
    text: "Open-plan layout we did for optimal daylight and ventilation.",
    likes: 18,
    comments: 6,
  },
];

export default function Homespace() {
  // const [posts,setPosts] = useState(samplePosts)
  const posts = samplePosts;
  const [filter, setFilter] = useState("Homeowner");

  return (
    <div className="homespace-wrap">
      {/* Left column - filters */}
      <aside className="hs-filter-card">
        <div className="hs-filter-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 5h18M6 12h12M10 19h4"
              stroke="#0a0f2c"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>Filter</div>
        </div>

        <div className="hs-filter-list">
          {["Homeowner", "Contractor", "Shopkeeper", "Painter"].map((f) => (
            <div
              key={f}
              className="hs-filter-item"
              onClick={() => setFilter(f)}
              style={{
                background:
                  filter === f
                    ? "linear-gradient(90deg,var(--primary-light),#fff)"
                    : "transparent",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 11l9-7 9 7v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8z"
                  stroke="#0a0f2c"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={{ fontWeight: 600 }}>{f}</div>
            </div>
          ))}
        </div>

        <button className="hs-generate-btn">Generate Layout</button>

        <div style={{ height: 20 }} />
        <div style={{ background: "#fff0", height: 140, borderRadius: 10 }} />
      </aside>

      {/* Center feed */}
      <main className="homespace-feed">
        {posts.map((post) => (
          <article key={post.id} className="hs-post-card">
            <header className="hs-post-header">
              <img src={post.avatar} alt="avatar" className="hs-avatar" />
              <div style={{ flex: 1 }}>
                <div className="hs-post-author">{post.author}</div>
                <div className="hs-post-role small-muted">{post.role}</div>
              </div>
              <button className="icon-btn" aria-label="options">
                ⋯
              </button>
            </header>

            <img src={post.image} alt="post" className="hs-post-image" />

            <div className="hs-post-body">
              <div className="hs-post-text">{post.text}</div>
            </div>

            <div className="hs-post-meta">
              <div className="hs-meta-item">❤ {post.likes}</div>
              <div className="hs-meta-item">💬 {post.comments}</div>
              <div
                style={{ marginLeft: "auto" }}
                className="hs-meta-item small-muted"
              >
                Save · Share
              </div>
            </div>
          </article>
        ))}
      </main>

      {/* Right sidebar */}
      <aside className="homespace-side">
        <div className="side-card">
          <h4 style={{ margin: 0 }}>Trending</h4>
          <div className="trending-list" style={{ marginTop: 12 }}>
            <div className="trending-item">
              <img
                className="trending-avatar"
                src="/images/avatar-shreya.jpg"
                alt="s"
              />
              <div>
                <div style={{ fontWeight: 700 }}>Shreya Gupta</div>
                <div className="small-muted">24 Liner</div>
              </div>
            </div>
            <div className="trending-item">
              <img
                className="trending-avatar"
                src="/images/avatar-vipin.jpg"
                alt="v"
              />
              <div>
                <div style={{ fontWeight: 700 }}>Vipin Yadav</div>
                <div className="small-muted">10 Liner</div>
              </div>
            </div>
            <div className="trending-item">
              <img
                className="trending-avatar"
                src="/images/avatar-sneha.jpg"
                alt="s"
              />
              <div>
                <div style={{ fontWeight: 700 }}>Sneha</div>
                <div className="small-muted">21 Liner</div>
              </div>
            </div>
          </div>
        </div>

        <div className="side-card side-cta">
          <h4 style={{ margin: 0 }}>Why Homespace?</h4>
          <div className="small-muted">
            Share your home renovation journey with our community.
          </div>
          <button>Upload Post</button>
        </div>

        <div className="side-card">
          <h4 style={{ margin: 0 }}>Wellhomespeace</h4>
          <div className="small-muted" style={{ marginTop: 8 }}>
            Create your home noise
          </div>
        </div>
      </aside>
    </div>
  );
}
