
import './globals.css';
import { UsersProvider } from './usersContext';

export const metadata = { title: 'User CRUD App' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <UsersProvider>
          {children}
        </UsersProvider>
      </body>
    </html>
  );
}
