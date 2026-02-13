// src/components/Homespace/Homespace.jsx
import React, { useState, useEffect } from "react";
import "./Homespace.css";
import {
  FaHome,
  FaUsers,
  FaPlusSquare,
  FaComments,
  FaUser,
  FaBell,
  FaHeart,
  FaShare,
  FaSave,
  FaSearch,
  FaPaperPlane,
  FaFilter,
  FaTimes,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

// ✅ Use Service functions instead of axios
import {
  getAllPosts,
  createPost,
  likePost,
  getComments,
  createComment,
} from "../Service/Service";

export default function Homespace() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("feed");
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({ text: "", image: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [posts, setPosts] = useState([]);
  const [allPosts, setAllPosts] = useState([]); // full list for filtering/search
  const [loading, setLoading] = useState(false);

  const [selectedPost, setSelectedPost] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharePost, setSharePost] = useState(null);

  // ===== Comment Modal States =====
  const [commentModal, setCommentModal] = useState(null);
  const [modalComments, setModalComments] = useState([]);
  const [modalNewComment, setModalNewComment] = useState("");
  const [comments, setComments] = useState([]); // inline comments (if used)
  const [newComment, setNewComment] = useState("");
  const [showCommentModal, setShowCommentModal] = useState(false);

  const filters = [
    "All",
    "Homeowner",
    "Contractor",
    "Labour/Mistri",
    "Dreamer",
  ];

  const navItems = [
    { id: "feed", label: "Feed", icon: <FaHome /> },
    { id: "Search", label: "Search", icon: <FaSearch /> },
    { id: "post", label: "Post", icon: <FaPlusSquare /> },
    { id: "profile", label: "Profile", icon: <FaUser /> },
  ];

  const navigate = useNavigate();
  const API_BASE = "http://127.0.0.1:8000";
  const token = localStorage.getItem("hominexAccessToken");

  // -------------------------
  // Fetch posts via Service
  // -------------------------
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await getAllPosts(token);
      // Ensure array fallback
      const data = Array.isArray(res) ? res : res.results || [];
      setPosts(data);
      setAllPosts(data);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setPosts([]);
      setAllPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // -------------------------
  // Create/Post submit
  // -------------------------
  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.text || newPost.text.trim() === "") return;

    try {
      const formData = new FormData();
      formData.append("text", newPost.text);
      if (newPost.image instanceof File)
        formData.append("image", newPost.image);
      // Service.createPost(formData, token)
      await createPost(formData, token);
      await fetchPosts();
      setShowModal(false);
      setNewPost({ text: "", image: "" });
    } catch (err) {
      console.error("Error creating post:", err);
    }
  };

  // -------------------------
  // Like post (toggle)
  // -------------------------
  const handleLike = async (id) => {
    try {
      const res = await likePost(id, token); // returns updated likes / liked state
      // res may contain likes and liked info; we handle both scenarios
      setPosts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                likes: typeof res?.likes !== "undefined" ? res.likes : p.likes,
                is_liked:
                  typeof res?.liked !== "undefined" ? res.liked : !p.is_liked,
              }
            : p
        )
      );
      setAllPosts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                likes: typeof res?.likes !== "undefined" ? res.likes : p.likes,
                is_liked:
                  typeof res?.liked !== "undefined" ? res.liked : !p.is_liked,
              }
            : p
        )
      );
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  // -------------------------
  // Inline comment submit (bottom of each post)
  // -------------------------
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedPost) return;

    try {
      const res = await createComment(
        selectedPost.id,
        { text: newComment },
        token
      );
      // append to local comments view (if you display inline)
      setComments((prev) => [...prev, res]);
      setNewComment("");
      // update comment_count in posts list (optimistic)
      setPosts((prev) =>
        prev.map((p) =>
          p.id === selectedPost.id
            ? { ...p, comments_count: (p.comments_count || 0) + 1 }
            : p
        )
      );
      setAllPosts((prev) =>
        prev.map((p) =>
          p.id === selectedPost.id
            ? { ...p, comments_count: (p.comments_count || 0) + 1 }
            : p
        )
      );
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  // -------------------------
  // Open comment modal and load comments via Service
  // -------------------------
  const handleOpenCommentModal = async (post) => {
    setCommentModal(post);
    try {
      const res = await getComments(post.id, token);
      const data = Array.isArray(res) ? res : res.results || [];
      setModalComments(data);
      setShowCommentModal(true);
    } catch (err) {
      console.error("Error fetching comments:", err);
      setModalComments([]);
      setShowCommentModal(true);
    }
  };

  // -------------------------
  // Add comment inside modal
  // -------------------------
  const handleAddModalComment = async (e) => {
    e.preventDefault();
    if (!modalNewComment.trim() || !commentModal) return;

    try {
      const res = await createComment(
        commentModal.id,
        { text: modalNewComment },
        token
      );
      setModalComments((prev) => [...prev, res]);
      setModalNewComment("");
      // update comment_count in posts lists
      setPosts((prev) =>
        prev.map((p) =>
          p.id === commentModal.id
            ? { ...p, comments_count: (p.comments_count || 0) + 1 }
            : p
        )
      );
      setAllPosts((prev) =>
        prev.map((p) =>
          p.id === commentModal.id
            ? { ...p, comments_count: (p.comments_count || 0) + 1 }
            : p
        )
      );
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  // -------------------------
  // Download post image with watermark
  // -------------------------
  const downloadWithWatermark = async (imageUrl) => {
    if (!imageUrl) return;
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = imageUrl;
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        ctx.font = "bold 36px Poppins";
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.textAlign = "right";
        ctx.fillText("HOMINEX 🏡", img.width - 80, img.height - 80);

        const link = document.createElement("a");
        link.download = "hominex-shared.jpg";
        link.href = canvas.toDataURL("image/jpeg");
        link.click();
      };
      img.onerror = (e) => {
        console.error("Image load error for watermark:", e);
      };
    } catch (err) {
      console.error("Watermark error:", err);
    }
  };

  // -------------------------
  // Filter logic (same as before)
  // -------------------------
  const handleFilter = (selectedFilter) => {
    setFilter(selectedFilter);
    setMenuOpen(false);

    if (selectedFilter === "All") {
      setPosts(allPosts);
      return;
    }

    const normalized = selectedFilter.toLowerCase().trim();

    let matchedRoles = [];
    if (normalized === "labour/mistri") {
      matchedRoles = ["labour/mistri"];
    } else if (normalized === "homeowner") {
      matchedRoles = ["homeowner"];
    } else if (normalized === "contractor") {
      matchedRoles = ["contractor"];
    } else if (normalized === "dreamer") {
      matchedRoles = ["dreamer"];
    }

    const filtered = allPosts.filter((p) =>
      matchedRoles.includes((p.user_role || "").toLowerCase())
    );

    setPosts(filtered);
  };

  // -------------------------
  // JSX (kept identical logic & structure)
  // -------------------------

  return (
    <div className="homespace-wrap">
      {/* ===== Mobile Header ===== */}
      <div className="mobile-header">
        <h2>Homespace</h2>
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaFilter size={20} color="#0a0f2c" />
        </button>
      </div>

      {/* ===== Filter Sidebar ===== */}
      <aside className={`hs-filter-card ${menuOpen ? "open" : ""}`}>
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
          {filters.map((f) => (
            <div
              key={f}
              className="hs-filter-item"
              onClick={() => handleFilter(f)} // ✅ working now
              style={{
                background:
                  filter === f
                    ? "linear-gradient(90deg,var(--primary-light),#fff)"
                    : "transparent",
              }}
            >
              <div style={{ fontWeight: 600 }}>{f}</div>
            </div>
          ))}
        </div>

        <div className="hs-love-note">
          <p className="small-muted" style={{ lineHeight: "1.6" }}>
            This is our <strong>first version</strong> — simple, raw, and made
            with love.{" "}
            <strong>
              Show your support by using, sharing, and giving feedback.
            </strong>
            <br />
            Post Your Idea, Thoughts, and Designs To ShowCase as Online Resume.
          </p>
        </div>
      </aside>

      {/* ===== Feed Section ===== */}
      <main className="homespace-feed">
        {loading && <p className="hs-loading">Loading posts...</p>}
        {!loading && posts.length === 0 && (
          <p className="hs-empty">No posts found.</p>
        )}

        {posts.map((post) => (
          <article key={post.id} className="hs-post-card">
            <header
              className="hs-post-header"
              onClick={() => navigate(`/users/${post.user_id}/profile`)}
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <img
                src={post.user_image || "/images/default-avatar.png"}
                alt="avatar"
                className="hs-avatar"
              />
              <div style={{ flex: 1 }}>
                <div className="hs-post-author">{post.user_name}</div>
                <div className="hs-post-role small-muted">
                  {post.user_role || "User"}
                </div>
              </div>
            </header>

            {post.image && (
              <img src={post.image} alt="post" className="hs-post-image" />
            )}

            <div className="hs-post-body">
              <div className="hs-post-text">{post.text}</div>
            </div>

            <div className="hs-post-meta">
              <div
                className="hs-meta-item"
                onClick={() => handleLike(post.id)}
                style={{
                  cursor: "pointer",
                  color: post.is_liked ? "red" : "inherit",
                }}
              >
                <FaHeart size={25} /> {post.likes}
              </div>

              <div
                className="hs-meta-item"
                onClick={() => handleOpenCommentModal(post)}
                style={{ cursor: "pointer" }}
              >
                <FaComments size={25} /> {post.comments_count || 0}
              </div>

              <div
                className="hs-meta-item"
                onClick={() => {
                  setSharePost(post);
                  setShowShareModal(true);
                }}
                style={{ cursor: "pointer" }}
              >
                <FaShare size={25} />
              </div>

              <div
                className="hs-meta-item small-muted"
                style={{ marginLeft: "auto" }}
                onClick={() => downloadWithWatermark(post.image)}
              >
                <FaSave size={25} />
              </div>
            </div>
          </article>
        ))}
      </main>
      {/* ===== Right Sidebar ===== */}
      <aside className="homespace-side">
        <div className="right-nav">
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`right-nav-item ${active === item.id ? "active" : ""}`}
              onClick={() => {
                setActive(item.id);
                if (item.id === "feed") navigate("/homespace");
                if (item.id === "post") setShowModal(true);
                if (item.id === "Search") setShowSearch(true);
                if (item.id === "profile") navigate("/profile");
              }}
            >
              <div className="icon">{item.icon}</div>
              <span className="label">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="side-card side-cta">
          <h4 style={{ margin: 0 }}>Why Homespace?</h4>
          <div
            className="small-muted"
            style={{ marginTop: 8, lineHeight: "1.6" }}
          >
            🏡 <strong>Post your layouts & designs</strong> – Show how you built
            your dream space.
            <br />
            ❤️ <strong>Receive ideas from others.</strong>
            <br />
            💬 <strong>Create Your Profile</strong> – Showcase as Your Online
            Resume.
            <br />
            🌟 <strong>Build your profile</strong> – Every post adds to your
            reputation.
          </div>

          <button onClick={() => setShowModal(true)}>Upload Post</button>
        </div>
      </aside>
      {/* ===== Bottom Navigation ===== */}
      <div className="bottom-nav">
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${active === item.id ? "active" : ""}`}
            onClick={() => {
              setActive(item.id);
              if (item.id === "post") setShowModal(true);
              if (item.id === "feed") navigate("/homespace");
              if (item.id === "profile") navigate("/profile");
              if (item.id === "Search") setShowSearch(true);
            }}
          >
            <div className="icon">{item.icon}</div>
            <span className="label">{item.label}</span>
          </div>
        ))}
      </div>
      {/* ===== Upload Modal ===== */}
      {showModal && (
        <div className="upload-modal">
          <div className="upload-box">
            <div className="upload-header">
              <h3>Create Post</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="upload-body">
              <form onSubmit={handlePostSubmit} className="upload-form">
                <textarea
                  placeholder="Write something..."
                  value={newPost.text}
                  onChange={(e) =>
                    setNewPost({ ...newPost, text: e.target.value })
                  }
                  required
                />
                <label htmlFor="imageUpload" className="upload-label">
                  <FaPlusSquare style={{ marginRight: "6px" }} /> Upload Image
                </label>
                <input
                  id="imageUpload"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setNewPost({ ...newPost, image: file });
                    }
                  }}
                />

                {newPost.image && (
                  <div className="image-preview">
                    <img
                      src={
                        newPost.image instanceof File
                          ? URL.createObjectURL(newPost.image)
                          : newPost.image
                      }
                      alt="Preview"
                    />
                    <button
                      type="button"
                      className="remove-img"
                      onClick={() => setNewPost({ ...newPost, image: "" })}
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="upload-footer">
                  <button type="submit" className="post-btn">
                    Post
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* ===== Search Modal ===== */}
      {showSearch && (
        <div className="search-modal">
          <div className="search-box">
            <div className="search-header">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search Homespace..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="close-btn"
                onClick={() => setShowSearch(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="search-results">
              {searchQuery ? (
                <>
                  <p className="search-hint">
                    Showing results for <strong>“{searchQuery}”</strong>
                  </p>

                  {/* ✅ Filtered results */}
                  <div className="search-result-list">
                    {allPosts
                      .filter((p) => {
                        const q = searchQuery.toLowerCase();
                        return (
                          (p.text && p.text.toLowerCase().includes(q)) ||
                          (p.user_name &&
                            p.user_name.toLowerCase().includes(q)) ||
                          (p.user_role && p.user_role.toLowerCase().includes(q))
                        );
                      })
                      .slice(0, 10) // Optional: show top 10
                      .map((post) => (
                        <div
                          key={post.id}
                          className="search-result-item"
                          onClick={() => {
                            setShowSearch(false);
                            navigate(`/users/${post.user_id}/profile`);
                          }}
                        >
                          <img
                            src={
                              post.image ||
                              post.user_image ||
                              "/images/default-avatar.png"
                            }
                            alt="post"
                            className="search-result-img"
                          />
                          <div className="search-result-info">
                            <h4>{post.user_name}</h4>
                            <p className="small-muted">
                              {post.user_role || "User"}
                            </p>
                            <p className="truncate">
                              {post.text.length > 60
                                ? post.text.slice(0, 60) + "..."
                                : post.text}
                            </p>
                          </div>
                        </div>
                      ))}

                    {allPosts.filter((p) => {
                      const q = searchQuery.toLowerCase();
                      return (
                        (p.text && p.text.toLowerCase().includes(q)) ||
                        (p.user_name &&
                          p.user_name.toLowerCase().includes(q)) ||
                        (p.user_role && p.user_role.toLowerCase().includes(q))
                      );
                    }).length === 0 && (
                      <p className="no-results">No matching posts found 😕</p>
                    )}
                  </div>
                </>
              ) : (
                <p className="search-hint">Start typing to search...</p>
              )}

              <div className="suggestions">
                <p>
                  🏡 Popular: “Modern Layouts”, “Affordable Homes”,
                  “Contractors”
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {showCommentModal && selectedPost && (
        <div className="comment-modal">
          <div className="comment-box">
            <div className="comment-header">
              <div className="comment-profile">
                <img
                  src={selectedPost.user_image || "/images/default-avatar.png"}
                  alt="avatar"
                  className="comment-avatar"
                />
                <div>
                  <h4>{selectedPost.user_name}</h4>
                  <p className="small-muted" style={{ marginTop: -20 }}>
                    {selectedPost.user_role}
                  </p>
                </div>
              </div>
              <button
                className="close-btn"
                onClick={() => setShowCommentModal(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="comment-body">
              {comments.length === 0 ? (
                <p className="no-comments">No comments yet. Be first!</p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="comment-item">
                    <img
                      src={
                        c.user_image
                          ? `${API_BASE}${c.user_image}`
                          : "/images/default-avatar.png"
                      }
                      alt="avatar"
                      className="comment-avatar-small"
                    />
                    <div className="comment-content">
                      <strong>{c.user_name}</strong>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="comment-input-wrap">
              <input
                type="text"
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button type="submit" className="send-btn">
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* For Share A Post In Diffrent Model  */}
      {/* ===== SHARE MODAL ===== */}
      {showShareModal && sharePost && (
        <div className="share-modal-overlay">
          <div className="share-box">
            <div className="share-header">
              <h3>Share This Post</h3>
              <button
                className="close-btn"
                onClick={() => setShowShareModal(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="share-body">
              <img src={sharePost.image} alt="Post" className="share-preview" />
              <p className="small-muted">Choose where to share this post 👇</p>
              <div className="share-icons">
                <a
                  href={`https://api.whatsapp.com/send?text=Check this amazing home design on Hominex 🏡: ${window.location.origin}/posts/${sharePost.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/icons/whatsapp.png" alt="WhatsApp" />
                </a>

                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.origin}/posts/${sharePost.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/icons/facebook.png" alt="Facebook" />
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?text=Check this home design on Hominex 🏡&url=${window.location.origin}/posts/${sharePost.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/icons/x.png" alt="X (Twitter)" />
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.origin}/posts/${sharePost.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/icons/linkedin.png" alt="LinkedIn" />
                </a>
              </div>
            </div>

            <div className="share-footer">
              <button
                className="download-btn"
                onClick={() => downloadWithWatermark(sharePost.image)}
              >
                Download with Hominex Watermark
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== COMMENT MODAL ===== */}
      {commentModal && (
        <div
          className="comment-modal-overlay"
          onClick={() => setCommentModal(null)}
        >
          <div className="comment-box" onClick={(e) => e.stopPropagation()}>
            <div className="comment-header">
              <div className="comment-profile">
                <img
                  src={commentModal.user_image || "/images/default-avatar.png"}
                  alt="avatar"
                  className="comment-avatar"
                />
                <div>
                  <h4>{commentModal.user_name || "User"}</h4>
                  <p className="small-muted" style={{ marginTop: -20 }}>
                    {commentModal.user_role || "User"}
                  </p>
                </div>
              </div>
              <button
                className="close-btn"
                onClick={() => setCommentModal(null)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="comment-body">
              {modalComments.length === 0 ? (
                <p className="no-comments">No comments yet. Be first!</p>
              ) : (
                modalComments.map((c) => (
                  <div key={c.id} className="comment-item">
                    <img
                      src={
                        c.user_image
                          ? `${API_BASE}${c.user_image}`
                          : "/images/default-avatar.png"
                      }
                      alt="avatar"
                      className="comment-avatar-small"
                    />
                    <div className="comment-content">
                      <strong>{c.user_name}</strong>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleAddModalComment}
              className="comment-input-wrap"
            >
              <input
                type="text"
                placeholder="Write a comment..."
                value={modalNewComment}
                onChange={(e) => setModalNewComment(e.target.value)}
              />
              <button type="submit" className="send-btn">
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
