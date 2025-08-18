import React, { useState } from "react";
import "./App.css";
import MouseFeed from "./assets/mouse.svg";
import Login from "./assets/login.svg";
import User1 from "./assets/user1.svg";
import User2 from "./assets/user2.svg";
import User3 from "./assets/user3.svg";
import user1Mood from "./assets/smile.png";
import user2Mood from "./assets/finger.png";
import user3Mood from "./assets/danger.png";
import comment from "./assets/comment.svg";
import share from "./assets/send.svg";
import heart from "./assets/heart.svg";
import video from "./assets/video.svg";
import mic from "./assets/mic.svg";
import plus from "./assets/plus.svg";
import send from "./assets/send2.svg";
import emotion from "./assets/emotion.svg";
import trash from "./assets/trash.svg";
import bold from "./assets/bold.svg";
import arrowDown from "./assets/arrowdown.svg";
import ordered from "./assets/ordered.svg";
import unordered from "./assets/unordered.svg";
import quotes from "./assets/quotes.svg";
import script from "./assets/script.svg";
import underline from "./assets/underline.svg";
import italic from "./assets/italic.svg";

function App() {
  const [currentPage, setCurrentPage] = useState("feed");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [newPostText, setNewPostText] = useState("");
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: {
        name: "Theresa Webb",
        avatar: User1,
      },
      userMood: user1Mood,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      shares: 3,
      isLiked: false,
    },
    {
      id: 2,
      user: {
        name: "John Doe",
        avatar: User2,
      },
      userMood: user2Mood,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      timestamp: "4 hours ago",
      likes: 156,
      comments: 23,
      shares: 12,
      isLiked: true,
    },
    {
      id: 3,
      user: {
        name: "Jane Doe",
        avatar: User3,
      },
      userMood: user3Mood,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      timestamp: "6 hours ago",
      likes: 89,
      comments: 15,
      shares: 7,
      isLiked: false,
    },
  ]);

  const [testAccounts, setTestAccounts] = useState({
    "demo@example.com": "password123",
    "test@user.com": "testpass",
  });

  const handleLike = (postId) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      setAuthMode("signin");
      return;
    }

    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            isLiked: !post.isLiked,
          };
        }
        return post;
      })
    );
  };

  const handlePostAction = (action) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      setAuthMode("signin");
      return;
    }
    alert("function not implemented");
  };

  const handlePublishPost = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      setAuthMode("signin");
      return;
    }
    if (!newPostText.trim()) return;

    const newPost = {
      id: Date.now(),
      user: {
        name: "Current User",
        avatar: User1,
      },
      userMood: user1Mood,
      content: newPostText,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
    };
    setPosts([newPost, ...posts]);
    setNewPostText("");
  };

  const handleAuth = (email, password, mode) => {
    if (mode === "signin") {
      if (testAccounts[email] === password) {
        setIsAuthenticated(true);
        setShowAuthModal(false);
        setCurrentPage("feed");
      } else {
        alert(
          "Invalid credentials. Use demo@example.com / password123 or test@user.com / testpass"
        );
      }
    } else {
      setTestAccounts((prev) => ({ ...prev, [email]: password }));
      setIsAuthenticated(true);
      setShowAuthModal(false);
      setCurrentPage("feed");
    }
  };

  const handleAlertMethod = () => {
    alert("function not implemented");
  };
  const handleSignOut = () => {
    setIsAuthenticated(false);
    setCurrentPage("feed");
  };

  const renderFeed = () => (
    <main className="main-content">
      <div className="feed-container">
        {/* Post Editor */}
        <div className="post">
          <div className="post-editor">
            <div className="post-editor-toolbox">
              <div className="post-editot-tools">
                <div className="paragraph" onClick={handleAlertMethod}>
                  Paragraph
                  <span>
                    <img src={arrowDown} />
                  </span>
                </div>
                <div className="tools">
                  <img
                    src={bold}
                    className="bold"
                    alt="bold"
                    onClick={handleAlertMethod}
                  />
                  <img
                    src={italic}
                    className="italic"
                    alt="italic"
                    onClick={handleAlertMethod}
                  />
                  <img
                    src={underline}
                    className="underline"
                    alt="underline"
                    onClick={handleAlertMethod}
                  />
                  <div className="vertical-line"></div>
                  <img
                    src={unordered}
                    className="unordered"
                    alt="unordered"
                    onClick={handleAlertMethod}
                  />
                  <img
                    src={ordered}
                    className="ordered"
                    alt="ordered"
                    onClick={handleAlertMethod}
                  />
                  <div className="vertical-line"></div>
                  <img
                    src={quotes}
                    className="quotes"
                    alt="quotes"
                    onClick={handleAlertMethod}
                  />
                  <img
                    src={script}
                    className="script"
                    alt="script"
                    onClick={handleAlertMethod}
                  />
                </div>
              </div>
              <img
                src={trash}
                alt="delete"
                className="deleteBtn"
                onClick={handleAlertMethod}
              />
            </div>
            <div className="post-editor-header">
              <img
                src={emotion}
                alt="Current user"
                style={{ padding: "0.125rem" }}
              />
              <textarea
                placeholder="How are you feeling today?"
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                className="post-input"
              />
            </div>
            <div className="post-editor-actions">
              <div className="post-editor-buttons">
                <img
                  src={plus}
                  alt="plus"
                  className="plusBtn"
                  onClick={handleAlertMethod}
                />
                <img src={mic} alt="mic" onClick={handleAlertMethod} />
                <img src={video} alt="video" onClick={handleAlertMethod} />
              </div>

              <img src={send} alt="publish" onClick={handlePublishPost} />
            </div>
          </div>
        </div>

        {/* Posts */}
        {posts.map((post) => (
          <article key={post.id} className="post">
            <div className="post-wrapper">
              <div className="post-header">
                <div className="post-user">
                  <img
                    src={post.user.avatar}
                    alt={post.user.name}
                    className="user-avatar-img"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="user-info">
                    <h3 className="user-name">{post.user.name}</h3>
                    <span className="post-timestamp">{post.timestamp}</span>
                  </div>
                </div>
              </div>

              <div className="post-content">
                <div className="usermood-wrapper">
                  <img
                    width="20px"
                    height="20px"
                    src={post.userMood}
                    alt="Post content"
                  />
                </div>

                <p className="post-text">{post.content}</p>
              </div>
            </div>
            <div className="post-actions">
              <button
                className={`action-btn ${post.isLiked ? "liked" : ""}`}
                onClick={() => handleLike(post.id)}
              >
                <img
                  src={heart}
                  alt="like"
                  style={{ color: post.isLiked ? "red" : undefined }}
                />
                <span>{post.likes}</span>
              </button>
              <button
                className="action-btn"
                onClick={() => handlePostAction("comment")}
              >
                <img src={comment} alt="like" />
                <span>{post.comments}</span>
              </button>
              <button
                className="action-btn"
                onClick={() => handlePostAction("share")}
              >
                <img src={share} alt="like" />
                <span>{post.shares}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );

  
  const handleLogin = () => {
    if (currentPage === "feed") {
      setCurrentPage("signin");
    } else {
      setCurrentPage("feed");
    }
  };
  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <img
              src={MouseFeed}
              alt="logo"
              className="logo"
              onClick={() => setCurrentPage("feed")}
            />
            <h1 className="logo-text" onClick={() => setCurrentPage("feed")}>
              foo-rum
            </h1>
          </div>
          <div className="header-actions">
            {isAuthenticated ? (
              <>
                <button className="btn-secondary" onClick={handleSignOut}>
                  Sign Out
                </button>
              </>
            ) : (
              <div className="login-container">
                <h1 className="login-text" onClick={handleLogin}>
                  {currentPage === "feed" ? "Login" : "Back to home"}
                </h1>
                {currentPage === "feed" && (
                  <img
                    src={Login}
                    alt="logo"
                    className="logo"
                    onClick={() => setCurrentPage("signin")}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {currentPage === "feed" && renderFeed()}
      {currentPage === "signin" && (
        <AuthPage
          mode="signin"
          onAuth={handleAuth}
          onBack={() => setCurrentPage("feed")}
          onSwitch={() => setCurrentPage("signup")}
        />
      )}
      {currentPage === "signup" && (
        <AuthPage
          mode="signup"
          onAuth={handleAuth}
          onBack={() => setCurrentPage("feed")}
          onSwitch={() => setCurrentPage("signin")}
        />
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <AuthContent
              mode={authMode}
              onAuth={handleAuth}
              onBack={() => setShowAuthModal(false)}
              onSwitch={() => setAuthMode(authMode === "signin" ? "signup" : "signin")}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function AuthPage({ mode, onAuth, onBack, onSwitch }) {
  const isSignin = mode === "signin";
  const title = isSignin ? "Sign in to continue" : "Create an account to continue";
  const subtitle = isSignin
    ? "Sign in to access all the features on this app"
    : "Create an account to access all the features on this app";

  return (
    <div className="auth-page">
      <AuthContent
        mode={mode}
        onAuth={onAuth}
        onBack={onBack}
        onSwitch={onSwitch}
      />
    </div>
  );
}

function AuthContent({ mode, onAuth, onBack, onSwitch }) {
  const isSignin = mode === "signin";
  const title = isSignin ? "Sign in to continue" : "Create an account to continue";
  const subtitle = isSignin
    ? "Sign in to access all the features on this app"
    : "Create an account to access all the features on this app";

  return (
    <div className="auth-container">
      <div className="auth-form-container">
        <div className="auth-title-container">
          <img
            src={Login}
            alt="logo"
            className="signin-logo"
            onClick={onBack}
          />
          <h1 className="auth-title">{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
        </div>
        <div className="auth-form-container">
          <AuthForm mode={mode} onAuth={onAuth} />
        </div>
      </div>
      <div className="auth-switch">
        {isSignin ? (
          <p>
            Do not have and account?{" "}
            <button onClick={onSwitch}>Sign Up</button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button onClick={onSwitch}>Sign In</button>
          </p>
        )}
      </div>
    </div>
  );
}

function AuthForm({ mode, onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat_password, setRepeat_password] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "signup") {
      if (password !== repeat_password) {
        alert("Passwords do not match");
        return;
      }
    }
    onAuth(email, password, mode);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="email">Email or username</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter your email or username"
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
        />
      </div>
      {mode === "signup" && (
        <div className="form-group">
          <label htmlFor="repeat_password">Repeat password</label>
          <input
            type="password"
            id="repeat_password"
            value={repeat_password}
            onChange={(e) => setRepeat_password(e.target.value)}
            required
            placeholder="Enter your password again"
          />
        </div>
      )}
      <button type="submit" className="btn-primary auth-submit">
        {mode === "signin" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
}

export default App;
