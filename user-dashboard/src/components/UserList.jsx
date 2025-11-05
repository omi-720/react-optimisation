import React, { useMemo, useState, useCallback } from "react";
import UserItem from "./UserItem";

export default function UserList({ users, onSelect, search, pageSize = 6 }) {
  const [page, setPage] = useState(1);

  // filteredUsers memoized
  const filtered = useMemo(() => {
    const q = (search || "").trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.username?.toLowerCase().includes(q)
    );
  }, [users, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  // clamp page if filtered shrinks
  if (page > totalPages) setPage(totalPages);

  const start = (page - 1) * pageSize;
  const pageUsers = filtered.slice(start, start + pageSize);

  const handleSelect = useCallback(
    (user) => {
      onSelect(user);
    },
    [onSelect]
  );

  return (
    <div>
      <div className="list">
        {pageUsers.map((u) => (
          <UserItem key={u.id} user={u} onSelect={handleSelect} />
        ))}
        {pageUsers.length === 0 && <div className="empty">No users found</div>}
      </div>

      <div className="pagination">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
