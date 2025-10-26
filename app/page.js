"use client";
import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import Link from "next/link";
import UserCard from "./components/UserCard";

export default function HomePage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) 
          throw new Error("Failed to fetch users");
        const data = await res.json();
        // console.log(data);
        setUsers(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, users]);
  if (loading)
    return (
      <p className="text-center mt-10 text-lg font-medium">Loading users...</p>
    );
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`}>
            <UserCard user={user} />
          </Link>
        ))}
      </div>
    </div>
  );
}
