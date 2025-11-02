import { useState, useRef } from "react";
import "./App.css";

const DEBUG = true; // <-- set to false after testing

function App() {
  const [avatar, setAvatar] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [git, setGit] = useState("");

  const [ticketNumber, setTicketNumber] = useState("");

  const [emailError, setEmailError] = useState("");
  const [imageError, setImageError] = useState("");
  const [status, setStatus] = useState("");
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) {
      console.log("[DEBUG] handleFile: no file");
      return;
    }
    console.log("[DEBUG] got file", file);

    const typeOk = file.type === "image/jpeg" || file.type === "image/png";
    if (!typeOk) {
      setStatus("error");
      setImageError("Only JPG or PNG allowed");
      return;
    }
    if (file.size > 500 * 1024) {
      setStatus("error");
      setImageError("File must be under 500KB");
      return;
    }

    setImageError("");
    setStatus("");
    setAvatar(URL.createObjectURL(file));
  };

  const handleImgChange = (e) => {
    console.log(
      "[DEBUG] input.onChange fired",
      e.target.files && e.target.files[0]
    );
    const file = e.target.files && e.target.files[0];
    handleFile(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => {
    console.log("[DEBUG] onDrop fired", e);
    e.preventDefault();
    e.stopPropagation();
    const dt = e.dataTransfer;
    let file = null;

    if (dt && dt.items && dt.items.length) {
      for (let i = 0; i < dt.items.length; i++) {
        const it = dt.items[i];
        if (it.kind === "file") {
          file = it.getAsFile();
          break;
        }
      }
    }
    if (!file && dt && dt.files && dt.files.length) {
      file = dt.files[0];
    }

    if (file) handleFile(file);
    else console.log("[DEBUG] drop: no file found in dataTransfer");
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("[DEBUG] dragEnter");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("[DEBUG] dragLeave");
  };

  const handleClickUploadArea = (e) => {
    console.log(
      "[DEBUG] uploadButton clicked, fileInputRef:",
      !!fileInputRef.current
    );
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(emailRegex.test(value) ? "" : "Invalid email address");
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };
  const handleGitChange = (e) => {
    setGit(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (emailError || imageError || !email || !avatar || !name) {
      setStatus("error");
      return;
    }
    const randomNum = "#" + Math.floor(10000 + Math.random() * 90000);
    setTicketNumber(randomNum);
    setStatus("success");
  };

  const debugUploadStyle = DEBUG
    ? {
        position: "relative",
        zIndex: 9999,
      }
    : {};

  const debugInputStyle = DEBUG
    ? {
        position: "static",
        width: "0%",
        height: "0px",
        opacity: 0,
        marginBottom: "0px",
      }
    : {
        position: "absolute",
        width: "1px",
        height: "1px",
        padding: 0,
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0,0,0,0)",
        whiteSpace: "nowrap",
        border: 0,
      };

  return (
    <div className="App">
      <header className="App-header">
        <div className="logo">
          <img src={`/assets/images/logo-mark.svg`} alt="logo" />
          <p>Coding Conf</p>
        </div>
        {status !== "success" ? (
          <>
            <h1>Your Journey to Coding Conf 2025 Starts Here!</h1>
            <h4>
              Secure your spot at next year's biggest coding conference.
            </h4>{" "}
          </>
        ) : (
          ""
        )}
      </header>

      <main>
        {status === "success" ? (
          <div className="box">
            <h2>
              Congrats, <span>{name}</span>! Your ticket is ready.
            </h2>
            <p>
              We've emailed your ticket to <span>{email}</span> and will send
              updates in the run up to the event.
            </p>
            <div className="preview">
              <div className="date">
                <div className="logo">
                  <img src={`/assets/images/logo-mark.svg`} alt="logo" />
                  <p>Coding Conf</p>
                </div>
                <p>Jan 31, 2025 / Austin, TX</p>
              </div>
              <div className="nameAndInfo">
                <img src={avatar} alt="avatar" width={120} />
                <div>
                  <p>{name}</p>
                  <p>
                    <img src="/assets/images/icon-github.svg" alt="github" />@
                    {git}
                  </p>
                  <p className="ticket-number">{ticketNumber}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="customUpload">
              <p>Upload Avatar</p>
              <input
                id="avatarInput"
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleImgChange}
                ref={fileInputRef}
                style={debugInputStyle}
              />
              <div
                className="uploadButton"
                style={debugUploadStyle}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {avatar ? (
                  <img src={avatar} alt="preview" className="avatar-preview" />
                ) : (
                  <img
                    src="/assets/images/icon-upload.svg"
                    alt="upload"
                    className="logoUpload"
                  />
                )}
                <p>Drag and drop or click to upload</p>
              </div>
              <h6>
                <img src="/assets/images/icon-info.svg" alt="info" />{" "}
                <span>Upload your photo (JPG or PNG, max size: 500KB).</span>
              </h6>{" "}
              {imageError && <span className="error">{imageError}</span>}
            </label>

            <label>
              <p>Full Name</p>{" "}
              <div className="content">
                <input type="text" value={name} onChange={handleNameChange} />
                <div className="border"></div>
              </div>
            </label>

            <label>
              <p>Email Address</p>
              <div className="content">
                <input
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={handleEmailChange}
                />
                <div className="border"></div>
              </div>
              {emailError && <span className="error">{emailError}</span>}
            </label>

            <label>
              <p>GitHub Username</p>
              <div className="content">
                <input
                  type="text"
                  placeholder="@yourusername"
                  value={git}
                  onChange={handleGitChange}
                />
                <div className="border"></div>
              </div>
            </label>

            {status === "error" && (
              <p className="error-msg"> Please fix the errors above.</p>
            )}

            <button type="submit">Generate My Ticket</button>
          </form>
        )}
      </main>
    </div>
  );
}

export default App;
