import React from "react";
import { Link } from "react-router-dom";
import { Menu, Dropdown } from "antd";
import { DownOutlined } from "@ant-design/icons";

const MoreDropdown = () => {
  const moreMenu = (
    <Menu
      style={{
        backgroundColor: "#0a0f2c",
        borderRadius: "8px",
        padding: "10px",
      }}
    >
      <Menu.Item key="1">
        <Link to="/howitworks" style={{ color: "white" }}>
          <i className="fas fa-cogs"></i> How It Works
        </Link>
      </Menu.Item>
      <Menu.Item key="2">
        <Link to="/testimonials" style={{ color: "white" }}>
          <i className="fas fa-comment-dots"></i> Testimonials
        </Link>
      </Menu.Item>
      <Menu.Item key="3">
        <Link to="/team" style={{ color: "white" }}>
          <i className="fas fa-users"></i> Team
        </Link>
      </Menu.Item>
      <Menu.Item key="4">
        <Link to="/founder" style={{ color: "white" }}>
          <i className="fas fa-user-tie"></i> Founder
        </Link>
      </Menu.Item>
      <Menu.Item key="5">
        <Link to="/features" style={{ color: "white" }}>
          <i className="fas fa-star"></i> Features
        </Link>
        
      </Menu.Item>

      <Menu.Item key="6">
        <Link to="/blog" style={{ color: "white" }}>
          <i className="fas fa-newspaper"></i> Blog
        </Link>
        
      </Menu.Item>

      <Menu.Item key="7">
        <Link to="/faq" style={{ color: "white" }}>
          <i className="fas fa-question-circle"></i> FAQ
        </Link>
        
      </Menu.Item>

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
