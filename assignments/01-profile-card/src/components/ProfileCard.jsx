import React from "react";

const ProfileCard = () => {
  return (
    <div style={CardStyle}>
      <h2 style={HeadingStyle}>Abubakar Sadiq</h2>
      <p style={ParagraphStyle}>Frontend Developer</p>
      <p style={ParagraphStyle}>Nigeria</p>
      <span
        style={{
          display: "block",
          marginTop: "20px",
          fontSize: "14px",
          padding: "10px",
          backgroundColor: "#e0e0e0",
          borderRadius: "4px",
        }}
      >
        <p style={ParagraphStyle}>I love writing and playing football.</p>
        <a href="https://assiddeeq.name.ng" style={LinkStyle}>
          Let's connect!
        </a>
      </span>
    </div>
  );
};

const CardStyle = {
  backgroundColor: "#f9f9f9",
  color: "#fff",
  padding: "10px 40px",
  borderRadius: "8px",
  textAlign: "center",
  width: "fit-content",
};

const HeadingStyle = {
  color: "#ff6f61",
};

const ParagraphStyle = {
  color: "#333",
};

const LinkStyle = {
  color: "#ff6f61",
  textDecoration: "none",
};

export default ProfileCard;
