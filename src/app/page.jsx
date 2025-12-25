
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <h1>Next.js User CRUD</h1>
      <Link href="/users">
        <button className="btn btn-primary">Go to Users</button>
      </Link>
    </div>
  );
}
