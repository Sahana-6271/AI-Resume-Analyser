import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Bell,
  UserCircle,
  LogOut
} from 'lucide-react';

function Navbar({ user, onLogout }) {
  const [search, setSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { name: 'Dashboard', path: '/' },
    { name: 'Resume Analysis', path: '/resume-analysis' },
    { name: 'Skill Gap Analysis', path: '/skill-gap' },
    { name: 'Job Matching', path: '/job-matching' },
    { name: 'Resume Improvement', path: '/resume-improvement' },
    { name: 'Settings', path: '/settings' }
  ];

  const notifications = JSON.parse(
    localStorage.getItem('careerNotifications') || '[]'
  );

  function handleSearch(e) {
    e.preventDefault();

    const result = pages.find(page =>
      page.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    if (result && search.trim()) {
      navigate(result.path);
      setSearch('');
    }
  }

  function markAllRead() {
    const updated = notifications.map(item => ({
      ...item,
      read: true
    }));

    localStorage.setItem(
      'careerNotifications',
      JSON.stringify(updated)
    );

    setShowNotifications(false);
  }

  const unreadCount = notifications.filter(
    item => !item.read
  ).length;

  return (
    <div className="navbar">

      <form className="navbar-search" onSubmit={handleSearch}>
        <Search size={18} />

        <input
          type="text"
          placeholder="Search pages..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </form>

      <div className="navbar-actions">

        <div className="notification-wrapper">
          <button
            className="navbar-icon-button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            type="button"
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="notification-badge">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <h3>Notifications</h3>

              {notifications.length === 0 ? (
                <p>No notifications yet.</p>
              ) : (
                notifications.map((item, index) => (
                  <div key={index} className="notification-item">
                    {item.message}
                  </div>
                ))
              )}

              {unreadCount > 0 && (
                <button onClick={markAllRead} type="button">
                  Mark all as read
                </button>
              )}
            </div>
          )}
        </div>

        <div className="profile-wrapper">

          <button
            className="profile-button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            type="button"
          >
            <UserCircle size={30} />

            <div className="profile-details">
              <span>{user?.full_name || 'Student'}</span>
              <small>Career Explorer</small>
            </div>
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <p>{user?.email}</p>

              <button
                type="button"
                onClick={onLogout}
                className="logout-button"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Navbar;