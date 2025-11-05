import useSWR from "swr";
import { fetcher, postUser, API_BASE } from "../api";

/**
 * useUsers
 * returns: { users, isLoading, isError, addUser, mutate }
 */
export function useUsers() {
  const endpoint = `${API_BASE}/users`;
  const { data, error, isLoading, mutate } = useSWR(endpoint, fetcher, {
    revalidateOnFocus: false,
  });

  // addUser with optimistic update: mutate locally then POST
  const addUser = async (newUser) => {
    // create optimistic user with temporary id
    const optimisticUser = { ...newUser, id: Date.now() };

    // mutate locally
    mutate((current = []) => [optimisticUser, ...current], false);

    try {
      const saved = await postUser(newUser); // attempts POST (jsonplaceholder)
      // replace optimistic user with server returned (or the saved one)
      mutate((current = []) =>
        current.map((u) => (u.id === optimisticUser.id ? saved : u))
      );
      return saved;
    } catch (err) {
      // rollback on error
      mutate();
      throw err;
    }
  };

  return {
    users: data || [],
    isLoading,
    isError: error,
    addUser,
    mutate,
  };
}
