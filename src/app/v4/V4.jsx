import React, { useEffect } from 'react';
import { Link } from '../components/Shell.jsx';
import { navigate } from '../router.js';
import Home from './Home.jsx';
import Booking from './Booking.jsx';
import { After, Booked, CheckIn, Me } from './Account.jsx';
import { useStudio } from './store.js';
import './v4.css';

/* The whole client journey: discover, book, prepare, check in, rate, manage. */
export default function V4({ path }) {
  const studio = useStudio();
  const [, , page = '', param] = path.split('/');
  const booking = studio.bookings.find((item) => item.id === param);
  const onBook = (preset, step = preset?.classId ? 'time' : 'class') => {
    studio.start(preset);
    navigate(`/v4/book/${step}`);
  };

  const needsDraft = page === 'book' && !studio.draft;
  useEffect(() => {
    if (needsDraft) studio.start();
  }, [needsDraft]);

  let content;
  if (page === 'book') content = studio.draft && <Booking step={param} studio={studio} />;
  else if (page === 'booked' && booking) content = <Booked booking={booking} />;
  else if (page === 'check-in' && booking) content = <CheckIn booking={booking} studio={studio} />;
  else if (page === 'after' && booking) content = <After booking={booking} studio={studio} onBook={onBook} />;
  else if (page) content = <Me studio={studio} onBook={onBook} />;
  else content = <Home onBook={onBook} />;

  return (
    <div className={`v4${page ? '' : ' v4-is-home'}`}>
      <div className="v4-top">
        <Link to="/v4" className="v4-logo" aria-label="TÆRA Pilates Studio, home">TÆRA</Link>
        <nav aria-label="Main">
          {!page && <><a href="#classes">Classes</a><a href="#prices">Prices</a><a href="#visit">Visit</a></>}
          <Link to="/v4/me" className="v4-top-me">My classes</Link>
        </nav>
      </div>
      {content}
    </div>
  );
}
