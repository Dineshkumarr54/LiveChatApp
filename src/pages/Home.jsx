import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/config';
import Navbar from '../components/Navbar';

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate('/login');
    }
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Welcome to Live Chat, {auth.currentUser?.displayName}!</h2>
      {/* ChatRoom will come next day */}
    </div>
  );
}
