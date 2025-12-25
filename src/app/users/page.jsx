
'use client';
import { useUsers } from '../usersContext';
import Link from 'next/link';

export default function UsersPage() {
  const { users, loading } = useUsers();

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h2>User List</h2>
      {users.map(user => (
        <div key={user.id} className="user-item">
          <div className="user-info">
            <b>{user.name}</b> - {user.email}
          </div>
          <Link href={`/users/${user.id}`}>
            <button className="btn btn-primary">View</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
