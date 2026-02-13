import React, { useEffect, useState } from "react";
import "./Profile.css";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCrown,
  FaEdit,
  FaSave,
  FaRegCalendarAlt,
  FaHeart,
  FaRegComment,
  FaTrash,
  FaPaperPlane,
  FaTimes,
  FaShare,
} from "react-icons/fa";

import { useParams } from "react-router-dom";

// ⭐ Import ALL profile services
import {
  getProfile,
  updateProfile,
  getUserPosts,
  updatePostCaption,
  removePost,
  getPostComments,
  addPostComment,
  getResume,
  updateResume,
} from "../../Service/Service";

const BASE_URL = "http://127.0.0.1:8000";

const Profile = () => {
  const token = localStorage.getItem("hominexAccessToken");
  const { userId } = useParams();

  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [bio, setBio] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [posts, setPosts] = useState([]);

  // Modals
  const [selectedPost, setSelectedPost] = useState(null);
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [editedCaption, setEditedCaption] = useState("");

  // Comment modal
  const [commentModal, setCommentModal] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Share Modal
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharePost, setSharePost] = useState(null);

  // Resume Stats
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [isEditingResume, setIsEditingResume] = useState(false);

  const [resume, setResume] = useState({
    profession: "",
    experience: "",
    education: "",
    projects: "",
    skills: "",
    awards: "",
    languages: "",
  });

  const isOwnProfile = !userId;

  // =========================================================
  // FETCH PROFILE
  // =========================================================
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await getProfile(userId, token);

        const imgPath = res.profile_image
          ? res.profile_image.startsWith("http")
            ? res.profile_image
            : `${BASE_URL}${res.profile_image}`
          : null;

        setUser(res);
        setProfileImage(imgPath);
        setBio(res.bio || "");
        setAddress(res.address || "");
        setPhone(res.phone_no || "");
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfileData();
  }, [token, userId]);

  // =========================================================
  // FETCH USER POSTS
  // =========================================================
  useEffect(() => {
    const loadPosts = async () => {
      if (!user) return;
      try {
        const res = await getUserPosts(userId, token);
        setPosts(res);
      } catch (err) {
        console.error("Error fetching posts:", err);
      }
    };
    loadPosts();
  }, [user, userId, token]);

  // =========================================================
  // IMAGE UPLOAD
  // =========================================================
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => setProfileImage(reader.result);
    reader.readAsDataURL(file);

    const formData = new FormData();
    formData.append("profile_image", file);

    try {
      const res = await updateProfile(formData, token);
      const imgPath = res.profile_image.startsWith("http")
        ? res.profile_image
        : `${BASE_URL}${res.profile_image}`;
      setProfileImage(imgPath);
      setUser(res);
    } catch (err) {
      console.error("Image upload error:", err);
    }
  };

  // =========================================================
  // FETCH RESUME
  // =========================================================
  useEffect(() => {
    const loadResume = async () => {
      try {
        const res = await getResume(userId, token);
        setResume(res);
      } catch (err) {
        console.error("Error fetching resume:", err);
      }
    };
    loadResume();
  }, [userId, token]);

  // =========================================================
  // SAVE RESUME
  // =========================================================
  const handleSaveResume = async () => {
    try {
      await updateResume(resume, token);
      setIsEditingResume(false);
    } catch (err) {
      console.error("Error saving resume:", err);
    }
  };

  // =========================================================
  // SAVE PROFILE
  // =========================================================
  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("bio", bio);
      formData.append("address", address);
      formData.append("phone_no", phone);
      if (imageFile) formData.append("profile_image", imageFile);

      const res = await updateProfile(formData, token);

      setUser(res);
      setIsEditing(false);
      setImageFile(null);
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  // =========================================================
  // EDIT POST
  // =========================================================
  const handleEditPost = (post) => {
    setEditedCaption(post.text || "");
    setIsEditingPost(true);
  };

  const handleSavePost = async () => {
    try {
      const res = await updatePostCaption(
        selectedPost.id,
        { text: editedCaption },
        token
      );

      setSelectedPost(res);
      setPosts((prev) => prev.map((p) => (p.id === selectedPost.id ? res : p)));
      setIsEditingPost(false);
    } catch (err) {
      console.error("Error saving post:", err);
    }
  };

  // =========================================================
  // DELETE POST
  // =========================================================
  const handleDeletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await removePost(id, token);

      setPosts(posts.filter((p) => p.id !== id));
      setSelectedPost(null);
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  // =========================================================
  // COMMENTS
  // =========================================================
  const handleOpenComments = async (post) => {
    setCommentModal(post);
    try {
      const res = await getPostComments(post.id, token);
      setComments(res);
    } catch (err) {
      console.error("Error loading comments:", err);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !commentModal) return;

    try {
      const res = await addPostComment(
        commentModal.id,
        { text: newComment },
        token
      );
      setComments([...comments, res]);
      setNewComment("");
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  // =========================================================
  // SHARE WATERMARK (same code)
  // =========================================================
  const downloadWithWatermark = async (imageUrl) => {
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
  };

  // =========================================================
  // LOADING STATE
  // =========================================================
  if (!user)
    return (
      <div className="profile-page">
        <p>Loading Profile...</p>
      </div>
    );

  // =========================================================
  // UI (FULL SAME AS YOURS)
  // =========================================================
  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* ===== PROFILE HEADER ===== */}
        <div className="profile-top">
          <div className="profile-avatar-wrapper">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="profile-avatar"
              />
            ) : (
              <FaUserCircle className="profile-avatar" />
            )}
            {isOwnProfile && (
              <label className="upload-btn">
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </label>
            )}
          </div>

          <div className="profile-info">
            <h2 className="profile-name">{user.name}</h2>
            <p className="profile-role">
              <FaCrown /> {user.role?.toUpperCase() || "USER"}
            </p>
            {isEditing && isOwnProfile ? (
              <textarea
                className="bio-input"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write something about yourself..."
              />
            ) : (
              <p className="bio-text">{bio || "No bio added yet."}</p>
            )}
            {isOwnProfile && (
              <button
                className="edit-profile-btn"
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              >
                {isEditing ? (
                  <>
                    <FaSave /> Save
                  </>
                ) : (
                  <>
                    <FaEdit /> Edit Profile
                  </>
                )}
              </button>
            )}

            <button
              className="edit-profile-btn"
              style={{ marginLeft: 10 }}
              onClick={() => setShowResumeModal(true)}
            >
              View Resume
            </button>
          </div>
        </div>

        {/* ===== INFO SECTION ===== */}
        <div className="info-section">
          <div className="info-item">
            <FaEnvelope /> {user.email}
          </div>
          <div className="info-item">
            <FaPhone />{" "}
            {isEditing && isOwnProfile ? (
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
              />
            ) : (
              phone || "Not Added"
            )}
          </div>
          <div className="info-item">
            <FaMapMarkerAlt />{" "}
            {isEditing && isOwnProfile ? (
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Your City, State"
              />
            ) : (
              address || "No Address"
            )}
          </div>
          <div className="info-item">
            <FaRegCalendarAlt /> Joined: Jan 2024
          </div>
        </div>

        {/* ===== POSTS SECTION ===== */}
        <div className="profile-posts-section">
          <h3>{isOwnProfile ? "Your Posts" : `${user.name}'s Posts`}</h3>
          {posts.length === 0 ? (
            <p className="no-posts">No posts yet</p>
          ) : (
            <div className="post-grid">
              {posts.map((p) => (
                <div className="post-card" key={p.id}>
                  <img
                    src={
                      p.image?.startsWith("http")
                        ? p.image
                        : `${BASE_URL}${p.image}`
                    }
                    alt="Post"
                    onClick={() => setSelectedPost(p)}
                  />
                  {/* <div className="post-card-actions">
                    <FaHeart color="#e63946" /> {p.likes || 0}
                    <span onClick={() => handleOpenComments(p)} style={{ marginLeft: 15 }}>
                      <FaRegComment /> {p.comments_count || 0}
                    </span>
                  </div> */}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===== POST MODAL (EDIT/DELETE) ===== */}
      {selectedPost && (
        <div
          className="post-modal-overlay"
          onClick={() => setSelectedPost(null)}
        >
          <div className="post-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="post-modal-close"
              onClick={() => setSelectedPost(null)}
            >
              ✕
            </button>
            <div className="post-modal-image">
              <img
                src={
                  selectedPost.image?.startsWith("http")
                    ? selectedPost.image
                    : `${BASE_URL}${selectedPost.image}`
                }
                alt="Post"
              />
            </div>

            <div className="post-modal-content">
              <h3>{selectedPost.author_name || user.name}</h3>
              {isEditingPost ? (
                <textarea
                  className="edit-caption-input"
                  value={editedCaption}
                  onChange={(e) => setEditedCaption(e.target.value)}
                />
              ) : (
                <p className="post-modal-text">
                  {selectedPost.text || "No description..."}
                </p>
              )}
              <div className="post-modal-actions">
                <span>
                  <FaHeart color="#e63946" /> {selectedPost.likes || 0}
                </span>
                <span onClick={() => handleOpenComments(selectedPost)}>
                  <FaRegComment /> {selectedPost.comments_count || 0}
                </span>
                <span
                  style={{ cursor: "pointer", marginLeft: "10px" }}
                  onClick={() => {
                    setSharePost(selectedPost);
                    setShowShareModal(true);
                  }}
                >
                  <FaShare /> {/* Share Icon */}
                </span>
              </div>

              {isOwnProfile && (
                <div className="post-modal-buttons">
                  {isEditingPost ? (
                    <>
                      <button className="edit-btn" onClick={handleSavePost}>
                        <FaSave /> Save
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => setIsEditingPost(false)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="edit-btn"
                        onClick={() => handleEditPost(selectedPost)}
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeletePost(selectedPost.id)}
                      >
                        <FaTrash /> Delete
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== COMMENT MODAL (Homespace Style) ===== */}
      {commentModal && (
        <div className="comment-modal-overlay">
          <div className="comment-box">
            <div className="comment-header">
              <div className="comment-profile">
                <img
                  src={commentModal.user_image || "/images/default-avatar.png"}
                  alt="avatar"
                  className="comment-avatar"
                />
                <div>
                  <h4>{commentModal.user_name || user.name}</h4>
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
              {comments.length === 0 ? (
                <p className="no-comments">No comments yet. Be first!</p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="comment-item">
                    <img
                      src={
                        c.user_image
                          ? `${BASE_URL}${c.user_image}`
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

            <form onSubmit={handleAddComment} className="comment-input-wrap">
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

      {/* share Model  */}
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
                ✕
              </button>
            </div>

            <div className="share-body">
              <img
                src={
                  sharePost.image?.startsWith("http")
                    ? sharePost.image
                    : `${BASE_URL}${sharePost.image}`
                }
                alt="Post"
                className="share-preview"
              />
              <p className="small-muted" style={{ marginTop: "10px" }}>
                Choose where to share this post 👇
              </p>

              <div className="share-icons">
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${sharePost.text}\n\nBy ${
                      sharePost.user_name || user.name
                    } on Hominex 🏡`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/icons/whatsapp.png" alt="WhatsApp" />
                </a>

                {/* Facebook */}
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    `${window.location.origin}/posts/${sharePost.id}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/icons/facebook.png" alt="Facebook" />
                </a>

                {/* X (Twitter) */}
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    `${sharePost.text}\n\nBy ${
                      sharePost.user_name || user.name
                    } on Hominex 🏡`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/icons/x.png" alt="X" />
                </a>

                {/* LinkedIn */}
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `${window.location.origin}/posts/${sharePost.id}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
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

      {/* ===== RESUME MODAL ===== */}
      {showResumeModal && (
        <div className="resume-modal-overlay">
          <div className="resume-modal professional-resume">
            <div className="resume-modal-header">
              <h3>Professional Resume</h3>
              <button
                className="close-btn"
                onClick={() => {
                  setShowResumeModal(false);
                  setIsEditingResume(false);
                }}
              >
                <FaTimes />
              </button>
            </div>

            <div className="resume-modal-body">
              <h2 className="resume-name">{user.name}</h2>

              {!isEditingResume ? (
                <>
                  <p className="resume-tagline">
                    {resume.profession || "Your Profession"}
                  </p>

                  {[
                    ["EXPERIENCE", resume.experience],
                    ["EDUCATION", resume.education],
                    ["PROJECTS", resume.projects],
                    ["SKILLS", resume.skills],
                    ["AWARDS", resume.awards],
                    ["LANGUAGES", resume.languages],
                  ].map(([title, value]) => (
                    <div key={title} className="resume-section-block">
                      <h4>{title}</h4>
                      <p>{value || "Not added yet"}</p>
                    </div>
                  ))}

                  {isOwnProfile && (
                    <div className="resume-edit-footer">
                      <button
                        className="edit-resume-btn"
                        onClick={() => setIsEditingResume(true)}
                      >
                        <FaEdit /> Edit Resume
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="resume-edit-form">
                    {[
                      "profession",
                      "experience",
                      "education",
                      "projects",
                      "skills",
                      "awards",
                      "languages",
                    ].map((field) => (
                      <div key={field}>
                        <label>
                          {field.charAt(0).toUpperCase() + field.slice(1)}
                        </label>
                        {field === "profession" || field === "languages" ? (
                          <input
                            type="text"
                            value={resume[field] || ""}
                            onChange={(e) =>
                              setResume({ ...resume, [field]: e.target.value })
                            }
                          />
                        ) : (
                          <textarea
                            rows="3"
                            value={resume[field] || ""}
                            onChange={(e) =>
                              setResume({ ...resume, [field]: e.target.value })
                            }
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="resume-edit-footer">
                    <button
                      className="save-resume-btn"
                      onClick={handleSaveResume}
                    >
                      <FaSave /> Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={() => setIsEditingResume(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
