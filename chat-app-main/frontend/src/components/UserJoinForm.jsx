import { useState } from 'react';

function UserJoinForm({ onJoin }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanUsername = username.trim();

    if (cleanUsername) {
      onJoin(cleanUsername);
    }
  };

  return (
    <form className="join-form" onSubmit={handleSubmit}>
      <label htmlFor="username">Display name</label>
      <div className="join-input-row">
        <input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Enter your name"
          maxLength={24}
          autoComplete="name"
        />
        <button type="submit" disabled={!username.trim()}>Join</button>
      </div>
    </form>
  );
}

export default UserJoinForm;
