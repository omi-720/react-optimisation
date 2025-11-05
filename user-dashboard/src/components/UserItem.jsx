import React from "react";

function UserItem({ user, onSelect }) {
  // small presentational component
  return (
    <div className="user-item" onClick={() => onSelect(user)}>
      <div className="user-name">{user.name}</div>
      <div className="user-username">@{user.username}</div>
    </div>
  );
}

// React.memo to avoid unnecessary re-renders if props don't change
export default React.memo(UserItem);
