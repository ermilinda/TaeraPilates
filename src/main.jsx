import React from 'react';
import ReactDOM from 'react-dom/client';
import Newsletter from './components/Newsletter.jsx';
import NewsletterV2 from './components/NewsletterV2.jsx';
import { NewsletterV3, NewsletterV4, NewsletterV5 } from './components/NewsletterConcepts.jsx';
import { NewsletterV6, NewsletterV7, NewsletterV8 } from './components/NewsletterV6V8.jsx';
import NewsletterV9V11 from './components/NewsletterV9V11.jsx';
import NewsletterV13 from './components/NewsletterV13.jsx';
import v12Video from './assets/v12-pilates.mp4';
import v12Poster from './assets/v12-pilates-poster.jpg';
import v14Video from './assets/v14-pilates.mp4';
import v14Poster from './assets/v14-pilates-poster.jpg';
import './styles/newsletter.css';
import './styles/hero-intros.css';

const NewsletterV9 = (props) => <NewsletterV9V11 {...props} version="V9" />;
const NewsletterV10 = (props) => <NewsletterV9V11 {...props} version="V10" />;
const NewsletterV11 = (props) => <NewsletterV9V11 {...props} version="V11" />;
const NewsletterV12 = (props) => <Newsletter {...props} version={12} heroVideo={v12Video} heroPoster={v12Poster} />;
const NewsletterV14 = (props) => <Newsletter {...props} version={14} heroVideo={v14Video} heroPoster={v14Poster} />;
// V15–V20: V1 with six different intro screens (see components/HeroIntro.jsx).
const introVersion = (version) => (props) => <Newsletter {...props} version={version} />;

const routes = {
  '/v2': NewsletterV2,
  '/v3': NewsletterV3,
  '/v4': NewsletterV4,
  '/v5': NewsletterV5,
  '/v6': NewsletterV6,
  '/v7': NewsletterV7,
  '/v8': NewsletterV8,
  '/v9': NewsletterV9,
  '/v10': NewsletterV10,
  '/v11': NewsletterV11,
  '/v12': NewsletterV12,
  '/v13': NewsletterV13,
  '/v14': NewsletterV14,
  '/v15': introVersion(15),
  '/v16': introVersion(16),
  '/v17': introVersion(17),
  '/v18': introVersion(18),
  '/v19': introVersion(19),
  '/v20': introVersion(20),
};
const Page = routes[window.location.pathname.replace(/\/+$/, '')] ?? Newsletter;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Page openingDate="2027-01-01T09:00:00" />
  </React.StrictMode>
);
