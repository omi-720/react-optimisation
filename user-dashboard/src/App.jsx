import React, { useState, useMemo, useCallback, lazy, Suspense } from "react";
import { useUsers } from "./hooks/useUsers";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import AddUserForm from "./components/AddUserForm";

const UserDetails = lazy(() => import("./components/UserDetails.lazy.jsx"));

export default function App() {
  const { users, isLoading, isError, addUser } = useUsers();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  // handler memoized to avoid recreating functions passed to memoized children
  const onSelect = useCallback((user) => {
    setSelected(user);
  }, []);

  const onAdd = useCallback(
    async (payload) => {
      const created = await addUser(payload);
      setSelected(created);
    },
    [addUser]
  );

  // memoize top-level stats or derived data if needed
  const total = useMemo(() => users?.length || 0, [users]);

  return (
    <div className="container">
      <header>
        <h1>User Dashboard</h1>
        <div className="meta">Users fetched: {total}</div>
      </header>

      <main className="grid">
        <section className="left">
          <div className="controls">
            <SearchBar value={search} onChange={setSearch} />
          </div>

          <div className="panel">
            <h2>Users</h2>
            {isError && <div className="err">Failed to load users.</div>}
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              <UserList users={users} onSelect={onSelect} search={search} />
            )}
          </div>
        </section>

        <aside className="right">
          <div className="panel">
            <Suspense fallback={<div>Loading details...</div>}>
              <UserDetails user={selected} />
            </Suspense>
          </div>

          <div className="panel">
            <AddUserForm onAdd={onAdd} />
          </div>
        </aside>
      </main>

      <footer>
        <small>Data from jsonplaceholder.typicode.com — added users are stored locally (optimistic UI)</small>
      </footer>
    </div>
  );
}
