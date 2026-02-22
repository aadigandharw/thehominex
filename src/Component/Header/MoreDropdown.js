import React from "react";
import { Link } from "react-router-dom";
import { Menu, Dropdown } from "antd";
import { DownOutlined } from "@ant-design/icons";

const MoreDropdown = ({ onItemClick }) => {
  const handleClick = () => {
    if (onItemClick) onItemClick(); // close hamburger menu
  };

  const moreMenu = (
    <Menu
      style={{
        backgroundColor: "#0a0f2c",
        borderRadius: "8px",
        padding: "10px",
      }}
    >
      {/* <Menu.Item key="1" onClick={handleClick}>
        <Link to="/howitworks" style={{ color: "white" }}>
          <i className="fas fa-cogs"></i> How It Works
        </Link>
      </Menu.Item> */}
      <Menu.Item key="2" onClick={handleClick}>
        <Link to="/testimonials" style={{ color: "white" }}>
          <i className="fas fa-comment-dots"></i> Testimonials
        </Link>
      </Menu.Item>

      {/* <Menu.Item key="3" onClick={handleClick}>
        <Link to="/features" style={{ color: "white" }}>
          <i className="fas fa-star"></i> Features
        </Link>
      </Menu.Item>
       */}
      
      {/* <Menu.Item key="4" onClick={handleClick}>
        <Link to="/blog" style={{ color: "white" }}>
          <i className="fas fa-newspaper"></i> Blog
        </Link>
      </Menu.Item> */}
      {/* <Menu.Item key="5" onClick={handleClick}>
        <Link to="/faq" style={{ color: "white" }}>
          <i className="fas fa-question-circle"></i> FAQ
        </Link>
      </Menu.Item> */}
      <Menu.Item key="6" onClick={handleClick}>
        <Link to="/privacy-policy" style={{ color: "white" }}>
          <i className="fas fa-user-shield"></i> Privacy Policy
        </Link>
      </Menu.Item>
      <Menu.Item key="7" onClick={handleClick}>
        <Link to="/terms" style={{ color: "white" }}>
          <i className="fas fa-scroll"></i> TermsAndConditions
        </Link>
      </Menu.Item>
      {/* <Menu.Item key="8" onClick={handleClick}>
        <Link to="/support" style={{ color: "white" }}>
          <i className="fas fa-headset"></i> Support
        </Link>
      </Menu.Item> */}
      {/* <Menu.Item key="9" onClick={handleClick}>
        <Link to="/chatbot" style={{ color: "white" }}>
          <i className="fas fa-robot"></i> Hominex Bot
        </Link>
      </Menu.Item> */}
      {/* <Menu.Item key="10" onClick={handleClick}>
        <Link to="/plans" style={{ color: "white" }}>
          <i className="fas fa-tags"></i> Plans
        </Link>
      </Menu.Item> */}
      <Menu.Item key="11" onClick={handleClick}>
        <Link to="/contact" style={{ color: "white" }}>
          <i className="fas fa-phone"></i> Contact
        </Link>
      </Menu.Item>
      {/* <Menu.Item key="12" onClick={handleClick}>
        <Link to="/pricing" style={{ color: "white" }}>
          <i className="fas fa-dollar-sign"></i> Pricing
        </Link>
      </Menu.Item> */}

      {/* <Menu.Item key="13" onClick={handleClick}>
        <Link to="/feedBack" style={{ color: "white" }}>
          <i className="fas fa-paper-plane"></i>
          FeedBack
        </Link>
      </Menu.Item> */}

      {/* This Will Added In Future */}
      {/* <Menu.Item key="15" onClick={handleClick}>
        <Link to="/language" style={{ color: "white" }}>
          <i className="fas fa-language"></i> Select Language
        </Link>
      </Menu.Item> */}
      {/* <Menu.Item key="3" onClick={handleClick}>
        <Link to="/team" style={{ color: "white" }}>
          <i className="fas fa-users"></i> Team
        </Link>
      </Menu.Item> */}
      {/* <Menu.Item key="4" onClick={handleClick}>
        <Link to="/founder" style={{ color: "white" }}>
          <i className="fas fa-user-tie"></i> Founder
        </Link>
      </Menu.Item> */}
    </Menu>
  );

  return (
    <Dropdown overlay={moreMenu} placement="bottom">
      <span style={{ color: "white", cursor: "pointer" }}>
        <i className="fas fa-ellipsis-h"></i> More <DownOutlined />
      </span>
    </Dropdown>
  );
};

export default MoreDropdown;
