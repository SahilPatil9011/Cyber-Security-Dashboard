import { useCallback, useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const sendNotification = useCallback(() => {
    const newNotification = {
      id: Date.now(),
      message: "New security alert generated",
      time: new Date().toLocaleTimeString(),
    };

    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  return (
    <div className="notifications-page">
      
      {/* Header */}
      <div className="notifications-header">
        <div>
          <h2>Notifications</h2>
          <p>System-generated security alerts</p>
        </div>

        <button onClick={sendNotification}>
          Send Notification
        </button>
      </div>

      {/* Summary */}
      <div className="notifications-summary">
        <h3>{notifications.length}</h3>
        <p>Total Notifications</p>
      </div>

      {/* Notification List */}
      <div className="notification-list">
        {notifications.length === 0 && (
          <p className="empty">No notifications yet</p>
        )}

        {notifications.map(note => (
          <div className="notification-card" key={note.id}>
            <div className="icon">🔔</div>
            <div className="content">
              <p>{note.message}</p>
              <span>{note.time}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Notifications;
