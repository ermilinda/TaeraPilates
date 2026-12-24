import React, { useState } from 'react';
import { navigate, usePath } from './router.js';
import useMediaQuery from './useMediaQuery.js';
import Landing from './screens/Landing.jsx';
import Welcome from './screens/Welcome.jsx';
import Home from './screens/Home.jsx';
import Classes from './screens/Classes.jsx';
import ClassDetail from './screens/ClassDetail.jsx';
import PickReformer from './screens/PickReformer.jsx';
import Packages from './screens/Packages.jsx';
import Profile from './screens/Profile.jsx';

const DEMO_BOOKING = { classId: 'foundations', day: 'tue', time: '09:30', reformer: 5 };

export default function App() {
  const path = usePath();
  const isWide = useMediaQuery('(min-width: 760px)');
  const [day, setDay] = useState('tue');
  const [selection, setSelection] = useState(DEMO_BOOKING);
  const [booking, setBooking] = useState(DEMO_BOOKING);

  const openClass = (classId, classDay, time) => {
    setSelection({ classId, day: classDay, time, reformer: 5 });
    navigate('/class');
  };
  const confirm = () => {
    setBooking(selection);
    navigate('/home');
  };

  switch (path) {
    case '/home':
      return <Home booking={booking} onOpenClass={openClass} />;
    case '/classes':
      return <Classes day={day} onDay={setDay} onOpenClass={openClass} />;
    case '/class':
      return <ClassDetail selection={selection} onSelect={setSelection} />;
    case '/class/reformer':
      return <PickReformer selection={selection} onSelect={setSelection} onConfirm={confirm} />;
    case '/packages':
      return <Packages />;
    case '/profile':
      return <Profile booking={booking} />;
    default:
      if (isWide) return <Landing onOpenClass={openClass} />;
      return <Welcome onCreateAccount={() => navigate('/home')} onSignIn={() => navigate('/home')} />;
  }
}
