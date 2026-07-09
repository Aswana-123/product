import React from "react";
import "./Sidebar.css";
import { FaHouse } from "react-icons/fa6";
import { AiOutlineProduct } from "react-icons/ai";
import { IoSettings } from "react-icons/io5";
import { AiOutlineLogout } from "react-icons/ai";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Dashboard</h2>

      <ul className="menu">
        <li className="active">
          <span><FaHouse /></span>
          <span>Dashboard</span>
        </li>

        <li>
          <span><AiOutlineProduct /></span>
          <span>Products</span>
        </li>

        <li>
          <span><IoSettings /></span>
          <span>Settings</span>
        </li>

        <li>
          <span><AiOutlineLogout /></span>
          <span>Logout</span>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;