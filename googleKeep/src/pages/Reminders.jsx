import React from 'react'
import { Icon } from "@iconify/react";
import './pages.css';

export default function Reminders() {
  return (
    <div className="mid">
        <Icon id='in' icon="ant-design:bell-twotone" width="25" height="25" />
      <p>Notes with upcoming reminders appear here</p>
    </div>
  )
}
