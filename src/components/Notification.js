import React from "react";

function Notification({showNotification}) {
  return (
    <div className={`notification-container ${showNotification ? 'show' : ''}`} >
    <center>
      <p>You have already entered this letter</p>
    </center> 
    </div>
  );
}

export default Notification;
