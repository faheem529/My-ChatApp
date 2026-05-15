import Avatar from './Avatar.jsx';

function OnlineUsers({ users, currentUserId }) {
  return (
    <aside className="online-panel" aria-label="Online users">
      <div className="online-header">
        <p className="eyebrow">Presence</p>
        <h2>Online</h2>
      </div>

      <ul className="online-list">
        {users.length === 0 && <li className="online-empty">Waiting for users</li>}
        {users.map((user) => (
          <li key={user.id}>
            <Avatar
              name={user.username}
              color={user.avatarColor}
              isCurrentUser={user.id === currentUserId}
            />
            <span>{user.id === currentUserId ? `${user.username} (you)` : user.username}</span>
            <i aria-hidden="true" />
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default OnlineUsers;
