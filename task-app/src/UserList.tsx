import { useEffect, useState } from "react";

interface User {
 id: number;
 name: string;
 email: string;
}

export function UserList() {
 const [users, setUsers] = useState<User[]>([]);
 const [loading, setLoading] = useState<boolean>(true);
 const [error, setError] = useState<string | null>(null);
 const fetchUsers = async () => {
  try {
   const response = await fetch("https://jsonplaceholder.typicode.com/users");

   const data: User[] = await response.json();
   setUsers(data);
  } catch (error) {
   if (error instanceof Error) {
    setError(error.message);
   }
  } finally {
   setLoading(false);
  }
 };
 useEffect(() => {
  fetchUsers();
 }, []);
 // Early returns happen HERE, before the main return
 if (loading) {
  return <p>Loading...</p>;
 }

 if (error) {
  return <p>Error: {error}</p>;
 }

 // If we reach here, loading is false AND error is null — safe to show the list
 return (
  <div>
   <h2>User List</h2>
   <ul>
    {users.map((user) => (
     <li key={user.id}>{user.name}</li>
    ))}
   </ul>
  </div>
 );
}
