
'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useUsers } from '../../usersContext';

export default function UserDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { users, updateUser, deleteUser } = useUsers();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const foundUser = users.find(u => u.id == id);
    if (foundUser) {
      setUser(foundUser);
      setName(foundUser.name);
      setEmail(foundUser.email);
    }
  }, [id, users]);

  const handleUpdate = async () => {
    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });
    updateUser(parseInt(id), { name, email });
    setIsEditing(false);
    alert('User updated successfully!');
  };

  const handleDelete = async () => {
    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: 'DELETE'
    });
    deleteUser(parseInt(id));
    router.push('/users');
  };

  if (!user) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h2 style={{textAlign: 'center'}}>User Detail</h2>
      {!isEditing ? (
        <div className="user-detail">
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <button className="btn btn-primary" onClick={() => setIsEditing(true)}>Update</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          <button className="btn btn-secondary" onClick={() => router.push('/users')}>Back</button>
        </div>
      ) : (
        <div>
          <h3>Update User</h3>
          <div className="form-group">
            <label>Name:</label>
            <input value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={handleUpdate}>Submit</button>
          <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
