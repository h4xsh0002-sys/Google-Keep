import React from 'react'
import { Icon } from "@iconify/react"
import keepIcon from "./keep icon.png"
import "./navbar.css"


export default function Navbar({ onToggle }) {
  return (
    <div>
      <nav className="navbar">
        <div className="icon">
          <Icon id="fa6" icon="fa6-solid:bars" width="20" height="20" onClick={onToggle} />
        </div>

        <img src={keepIcon} alt="Keep" />
        <p>Keep</p>
        <div className="search">
          <Icon id='ic' icon="ant-design:search-outlined" width="20" height="20" />
          <input id="in" type="text" placeholder="Search" />
        </div>
        <div className="iconif">
          <Icon icon="codicon:refresh-compact" width="20" height="20" />
          <Icon icon="dinkie-icons:view-grid" width="20" height="20" />
          <Icon icon="ep:setting" width="20" height="20" />
        </div>
      </nav>

    </div>
  )
}
