import React from "react";

/**
 * UserDetails component - will be loaded lazily
 * Expects `user` prop (object) or null
 */
export default function UserDetails({ user }) {
  if (!user) {
    return <div className="details empty">Select a user to view details</div>;
  }

  return (
    <div className="details">
      <h3>{user.name}</h3>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>

      {user.phone && (
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
      )}

      {user.website && (
        <p>
          <strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a>
        </p>
      )}

      {user.address && (
        <div>
          <strong>Address:</strong>
          <div className="address">
            {user.address.suite}, {user.address.street}, {user.address.city}
          </div>
        </div>
      )}

      {user.company && (
        <div>
          <strong>Company:</strong>
          <div>{user.company.name}</div>
        </div>
      )}
    </div>
  );
}
