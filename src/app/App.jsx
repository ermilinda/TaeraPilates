import React, { Suspense, lazy, useState } from 'react';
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
import { ReserveV2, SessionsV2, WelcomeV2 } from './screens/V2.jsx';
import ClassesV3 from './screens/V3.jsx';
import V4 from './v4/V4.jsx';

const Studio = lazy(() => import('./studio/Studio.jsx'));

const DEMO_BOOKING = { classId: 'foundations', day: 'tue', time: '09:30', reformer: 5 };

export default function App() {
  const path = usePath();
  const isWide = useMediaQuery('(min-width: 760px)');
  const [day, setDay] = useState('tue');
  const [selection, setSelection] = useState(DEMO_BOOKING);
  const [booking, setBooking] = useState(DEMO_BOOKING);

  const [choiceV2, setChoiceV2] = useState({ day: 'tue', time: '09:30' });

  const reserve = (classId, classDay, time) => {
    setSelection({ classId, day: classDay, time, reformer: 5 });
    navigate('/class/reformer');
  };
  const openClass = (classId, classDay, time) => {
    setSelection({ classId, day: classDay, time, reformer: 5 });
    navigate('/class');
  };
  const confirm = () => {
    setBooking(selection);
    navigate('/home');
  };

  if (path === '/studio' || path.startsWith('/studio/')) return <Suspense fallback={null}><Studio path={path} /></Suspense>;
  if (path === '/v4' || path.startsWith('/v4/')) return <V4 path={path} />;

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
    case '/v2':
      return <WelcomeV2 />;
    case '/v2/sessions':
      return <SessionsV2 onChoose={setChoiceV2} onOpenClass={openClass} />;
    case '/v2/reserve':
      return <ReserveV2 choice={choiceV2} onChoose={setChoiceV2} onReserve={reserve} />;
    case '/v3':
      return <ClassesV3 onReserve={reserve} onOpenClass={openClass} />;
    default:
      if (isWide) return <Landing onOpenClass={openClass} />;
      return <Welcome onCreateAccount={() => navigate('/home')} onSignIn={() => navigate('/home')} />;
  }
}
