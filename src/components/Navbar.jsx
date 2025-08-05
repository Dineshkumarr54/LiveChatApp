import { auth } from '../firebase/config';
import { signOut } from 'firebase/auth';

export default function Navbar() {
  return (
    <nav>
      <h3>Live Chat</h3>
      {auth.currentUser && (
        <button onClick={() => signOut(auth)}>Logout</button>
      )}
    </nav>
  );
}
