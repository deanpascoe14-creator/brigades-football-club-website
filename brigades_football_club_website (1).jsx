import React from 'react';

export default function BrigadesFootballClubWebsite() {
  const [activePage, setActivePage] = React.useState('home');
  const [heroIndex, setHeroIndex] = React.useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [countdown, setCountdown] = React.useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const logoUrl = '/mnt/data/Brigades Logo.png';
  const nextMatchDate = new Date('2026-04-18T14:00:00');

  const photos = {
    hero: '/mnt/data/548630988_1293746635878265_1548366803457966469_n.jpg',
    action: '/mnt/data/495543149_1187874603132136_6814977374861766258_n.jpg',
    community: '/mnt/data/490077527_1168268981759365_7285427223825803206_n.jpg',
    players: '/mnt/data/494708013_1187051253214471_3565434660682720911_n.jpg',
    coach: '/mnt/data/495533747_1187909069795356_2441746143595540538_n.jpg',
    celebration: '/mnt/data/500097289_1197488308837432_293188617043054795_n.jpg',
    women: '/mnt/data/531319106_1264263968826532_2076883833804307447_n.jpg',
  };

  const heroSlides = [
    {
      image: photos.celebration,
      eyebrow: '2025 League Premiers',
      title: 'Proud history. Strong community. Defending League premiers.',
      text: 'The digital home of Brigades Football Club with registrations, fixtures, sponsors, club news, committee contacts and pathways from juniors through to senior football.',
    },
    {
      image: photos.action,
      eyebrow: 'Game Day Intensity',
      title: 'Country football built on effort, pride and connection.',
      text: 'Follow Brigades across League, Reserves, Colts, Women and junior football through one professional club website.',
    },
    {
      image: photos.women,
      eyebrow: 'Whole Club Pathways',
      title: 'From junior football to senior success, one club.',
      text: 'A modern club experience for players, families, supporters, volunteers and sponsors.',
    },
  ];

  const sponsors = [
    {
      name: 'JMH Group',
      tier: 'Major Sponsor',
      logo: '/mnt/data/images.png',
      url: 'https://jmhgroup.net.au/',
    },
    {
      name: 'AMD Chartered Accountants & Advisors',
      tier: 'Sponsor',
      logo: '/mnt/data/AMD Logo.png',
      url: 'https://amdaccountants.com.au/',
    },
    {
      name: 'Geraldton Toyota',
      tier: 'Sponsor',
      logo: '/mnt/data/Geraldton Toyota Black Logo - Stacked.jpg',
      url: 'https://www.geraldtontoyota.com.au/?gclsrc=aw.ds&gad_source=1&gad_campaignid=270442279&gbraid=0AAAAAD9tldZsLfa07dAgEC-MN3_MpXrEi&gclid=CjwKCAjwpcTNBhA5EiwAdO1S9ih2k5TnvkdhVBeqkdlDgpO2iChJYdAVBNO7NQwcnaL1Xa_WGnRtBBoCXJIQAvD_BwE',
    },
  ];

  const juniorTeams = ['U8s', 'Year 3', 'Year 4', 'Year 5', 'Year 6', 'Year 7', 'Year 8', 'Youth Girls', 'U16s'];
  const seniorTeams = ['Women', 'Colts', 'Reserves', 'League'];

  const seniorCommittee = [
    { role: 'President', name: 'Dean Pascoe', phone: '0428 575 411', email: 'deanpascoe14@hotmail.com' },
    { role: 'Secretary', name: 'Julie Godenzie', phone: '0424 173 676', email: 'brigadesfc@gmail.com' },
    { role: 'Registrar', name: 'Leanne Obrien', phone: '0408 218 281', email: 'obrien.clan@bigpond.com' },
  ];

  const juniorCommittee = [
    { role: 'President', name: 'Elise Ronan', phone: '0438 650 330' },
    { role: 'Secretary', name: 'Jessica Finch', phone: '0403 685 042' },
  ];

  const fixturePreview = [
    { round: 'Round 1', date: 'Sat 18 Apr 2026', note: 'League fixture available via PlayHQ' },
    { round: 'Round 2', date: 'Sat 25 Apr 2026', note: 'ANZAC Day round' },
    { round: 'Round 3', date: 'Sat 2 May 2026', note: 'Check full fixture for venue details' },
  ];

  const latestResults = [
    {
      team: 'League',
      badge: '2025 Premiers',
      text: 'Reigning League premiers heading into the 2026 season.',
      url: 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-league/54c8ce84',
    },
    {
      team: 'Colts',
      badge: '2025 Results',
      text: 'View last season results and stats on PlayHQ.',
      url: 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-colts/29787676',
    },
    {
      team: 'Reserves',
      badge: '2025 Results',
      text: 'See the full 2025 fixture, scores and team page.',
      url: 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-reserves/54ef9888',
    },
    {
      team: 'Women',
      badge: '2025 Results',
      text: 'Check final scores and season details on PlayHQ.',
      url: 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-women/b5540fbd',
    },
  ];

  const newsFeed = [
    {
      category: 'Club Update',
      title: 'Brigades enter 2026 as defending League premiers',
      text: 'The season has not started yet, but the club heads into 2026 on the back of last year’s League premiership.',
    },
    {
      category: 'Registrations',
      title: 'Junior and senior registrations live on PlayHQ',
      text: 'Families and players can head to our PlayHQ profile for registrations, fixtures and team information.',
    },
    {
      category: 'Sponsors',
      title: 'Thank you to the businesses backing Brigades',
      text: 'We proudly acknowledge JMH Group, AMD Chartered Accountants & Advisors and Geraldton Toyota.',
    },
  ];

  const awards = [
    {
      title: 'Player of the Week',
      name: 'Coming Soon',
      text: 'This feature will highlight standout on-field performances during the 2026 season.',
      image: photos.players,
    },
    {
      title: 'Club Award',
      name: '2025 League Premiers',
      text: 'Celebrate key club achievements, milestones and major moments across the season.',
      image: photos.celebration,
    },
  ];

  const gallery = [
    { src: photos.action, title: 'Game Day Action' },
    { src: photos.community, title: 'Club Community' },
    { src: photos.players, title: 'Senior Squad' },
    { src: photos.coach, title: 'Coaches & Leaders' },
    { src: photos.women, title: 'Women’s Football' },
    { src: photos.celebration, title: 'Premiership Moments' },
  ];

  const historyText = `Brigades Football Club is one of Geraldton’s proud long-standing football clubs and has been part of the region’s sporting fabric for well over a century. The club was originally established in 1909 as the Fire Brigades Football Club, reflecting its early connection to the local fire service and the strong working community of the town.

Over time, the club became known simply as Brigades Football Club, but the values that shaped those early years — discipline, teamwork, loyalty and community pride — still define the club today.

A major milestone in the club’s development came in 1985 when Brigades built its current clubrooms and home ground base at GBSC Sports Park. That move gave the club a permanent home and created a place where players, supporters, families and volunteers could build the strong club culture Brigades is known for.

Since then, Brigades has continued to play an important role in the Great Northern Football League, fielding teams across League, Reserves, Colts, Women’s football and junior grades. The club has always taken pride in developing local talent and providing a pathway from junior football through to senior football.

The 2025 season added another proud chapter to the story of Brigades when the club claimed the GNFL League Premiership, reinforcing its standing as one of the respected football clubs in the region.

Today, Brigades Football Club remains built on tradition, community and football pride — a club with deep roots, a strong present and an exciting future.`;

  const playHqClub = 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba';
  const playHqLeague2026 = 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2026/teams/brigades-league/a0d9e8a7';
  const facebookUrl = 'https://www.facebook.com/p/Brigades-Football-Senior-Club-100057288227155/';
  const instagramUrl = '#';

  React.useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  React.useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = nextMatchDate.getTime() - now.getTime();
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const navButton = (key, label) => (
    <button
      key={key}
      onClick={() => {
        setActivePage(key);
        setMobileMenuOpen(false);
      }}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        activePage === key ? 'bg-yellow-400 text-slate-950' : 'bg-white/5 text-white hover:bg-white/10'
      }`}
    >
      {label}
    </button>
  );

  const photoCard = (src, title, height = 'min-h-72') => (
    <div className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 ${height}`}>
      <img src={src} alt={title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
      <div className="relative flex h-full items-end p-6">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-yellow-300">Brigades Football Club</div>
          <div className="mt-2 text-2xl font-semibold text-white">{title}</div>
        </div>
      </div>
    </div>
  );

  const teamTile = (team, url) => (
    <a href={url} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-yellow-400/40 hover:bg-white/10">
      <div className="text-xl font-semibold">{team}</div>
      <div className="mt-2 text-sm text-slate-300">Fixtures, results and updates on PlayHQ.</div>
    </a>
  );

  const renderHomePage = () => {
    const slide = heroSlides[heroIndex];

    return (
      <>
        <section className="relative overflow-hidden border-b border-white/10 pt-10">
          <div className="absolute left-0 top-0 z-20 w-full bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 py-2 text-center text-sm font-bold uppercase tracking-[0.25em] text-slate-950 shadow-lg">
            2025 GNFL League Premiers
          </div>
          <img src={slide.image} alt={slide.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-blue-950/45" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.25),transparent_25%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
                {slide.eyebrow}
              </div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base text-slate-200 sm:text-lg">
                {slide.text}
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <a href={playHqClub} target="_blank" rel="noreferrer" className="rounded-2xl bg-yellow-400 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-yellow-400/20 transition hover:scale-[1.02]">
                  Register on PlayHQ
                </a>
                <button onClick={() => setActivePage('juniors')} className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/15">
                  Junior Hub
                </button>
                <button onClick={() => setActivePage('seniors')} className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/15">
                  Senior Hub
                </button>
              </div>
              <div className="mt-6 flex gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setHeroIndex(index)}
                    className={`h-2.5 rounded-full transition ${heroIndex === index ? 'w-10 bg-yellow-400' : 'w-2.5 bg-white/45'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-end justify-end">
              <div className="w-full max-w-sm rounded-[2rem] border border-yellow-400/20 bg-slate-950/40 p-4 shadow-2xl backdrop-blur">
                <img src={logoUrl} alt="Brigades Football Club logo" className="h-auto w-full rounded-[1.5rem] object-contain" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-yellow-400/20 bg-gradient-to-br from-yellow-400/15 to-blue-950/50 p-6">
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">Match Day Countdown</div>
              <h2 className="mt-3 text-2xl font-bold text-white">Countdown to Round 1</h2>
              <p className="mt-2 text-slate-300">Saturday 18 April 2026</p>
              <div className="mt-6 grid grid-cols-4 gap-3 text-center">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Mins', value: countdown.minutes },
                  { label: 'Secs', value: countdown.seconds },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <div className="text-3xl font-bold text-white">{item.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.25em] text-yellow-400">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900 p-6">
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Live Ladder Widget</div>
              <h2 className="mt-3 text-2xl font-bold">GNFL Ladder / Fixtures</h2>
              <div className="mt-4 overflow-hidden rounded-2xl border-2 border-yellow-400/30 bg-slate-950 shadow-lg">
                <iframe title="GNFL Ladder Widget" src={playHqLeague2026} className="h-[360px] w-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm uppercase tracking-[0.25em] text-yellow-400">Senior Teams</div>
              <div className="mt-2 text-3xl font-semibold">4</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm uppercase tracking-[0.25em] text-yellow-400">Junior Teams</div>
              <div className="mt-2 text-3xl font-semibold">9</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm uppercase tracking-[0.25em] text-yellow-400">Home Ground</div>
              <div className="mt-2 text-xl font-semibold">GBSC Sports Park</div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">Junior Registration</div>
                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Junior registrations are now open</h2>
                <p className="mt-3 max-w-3xl text-slate-200">
                  Register for Brigades junior football and become part of a club with strong pathways, community pride and a long history in Geraldton football.
                </p>
              </div>
              <a href={playHqClub} target="_blank" rel="noreferrer" className="inline-flex rounded-2xl bg-white px-5 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
                Register Juniors Now
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-8">
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Join Brigades</div>
              <h2 className="mt-3 text-3xl font-bold">Simple player registration funnel</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">Step 1</div>
                  <div className="mt-2 text-xl font-semibold">Choose your pathway</div>
                  <div className="mt-2 text-sm text-slate-300">Junior, Women, Colts, Reserves or League.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">Step 2</div>
                  <div className="mt-2 text-xl font-semibold">Register on PlayHQ</div>
                  <div className="mt-2 text-sm text-slate-300">Use the official Brigades PlayHQ page to get started.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">Step 3</div>
                  <div className="mt-2 text-xl font-semibold">Hear from the club</div>
                  <div className="mt-2 text-sm text-slate-300">A committee member can follow up with training and season details.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">Step 4</div>
                  <div className="mt-2 text-xl font-semibold">Become a Hawk</div>
                  <div className="mt-2 text-sm text-slate-300">Join a club built on pride, community and tradition.</div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={playHqClub} target="_blank" rel="noreferrer" className="rounded-2xl bg-yellow-400 px-5 py-3 font-semibold text-slate-950">Start Registration</a>
                <a href={`mailto:${seniorCommittee[1].email}`} className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white">Email the Club</a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-8">
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Sponsor Advertising Panels</div>
              <h2 className="mt-3 text-3xl font-bold">Premium business exposure</h2>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-300">Homepage Hero Panel</div>
                  <div className="mt-2 text-xl font-semibold text-white">Major sponsor visibility</div>
                  <div className="mt-2 text-sm text-slate-300">Top-of-site exposure beside fixtures, registrations and club news.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">Match Day Partner</div>
                  <div className="mt-2 text-xl font-semibold text-white">Round-by-round spotlight</div>
                  <div className="mt-2 text-sm text-slate-300">Ideal for game day businesses wanting rotating weekly promotion.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">Junior Pathway Supporter</div>
                  <div className="mt-2 text-xl font-semibold text-white">Family-facing placement</div>
                  <div className="mt-2 text-sm text-slate-300">Perfect for businesses wanting strong community and junior exposure.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">Latest Results</div>
                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Season hasn’t started yet — but Brigades are reigning League premiers</h2>
                <p className="mt-3 max-w-3xl text-slate-200">
                  Use the quick links below to view 2025 results across Colts, Reserves, Women and League on PlayHQ.
                </p>
              </div>
              <a href={playHqLeague2026} target="_blank" rel="noreferrer" className="inline-flex rounded-2xl bg-white px-5 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
                2026 League Fixture
              </a>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {latestResults.map((item) => (
                <a key={item.team} href={item.url} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition hover:-translate-y-0.5 hover:border-yellow-400/40">
                  <div className="text-xs uppercase tracking-[0.3em] text-yellow-400">{item.badge}</div>
                  <div className="mt-3 text-2xl font-semibold text-white">{item.team}</div>
                  <div className="mt-3 text-sm text-slate-300">{item.text}</div>
                  <div className="mt-4 text-sm font-semibold text-yellow-300">Open PlayHQ →</div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Our History</div>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Since 1909</h2>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-8">
              <p className="whitespace-pre-line leading-8 text-slate-300">{historyText}</p>
            </div>
            <div>{photoCard(photos.hero, 'Built on Tradition', 'min-h-[28rem]')}</div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Pathways</div>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">One club, strong junior and senior pathways</h2>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setActivePage('juniors')} className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10">Open Junior Page</button>
              <button onClick={() => setActivePage('seniors')} className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10">Open Senior Page</button>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-xl">
              <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Junior Football</div>
              <h3 className="text-2xl font-semibold">Building the future of Brigades</h3>
              <p className="mt-3 text-slate-300">Our junior program welcomes players across multiple age groups and keeps families connected to the club from the ground up.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {juniorTeams.map((team) => (
                  <span key={team} className="rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-200">{team}</span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-xl">
              <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Senior Football</div>
              <h3 className="text-2xl font-semibold">Competing with pride each weekend</h3>
              <p className="mt-3 text-slate-300">From Women and Colts through to Reserves and League, Brigades fields teams that represent the club with effort, connection and tradition.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {teamTile('Women', 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-women/b5540fbd')}
                {teamTile('Colts', 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-colts/29787676')}
                {teamTile('Reserves', 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-reserves/54ef9888')}
                {teamTile('League', playHqLeague2026)}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-8">
              <div className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Live Ladder Widget</div>
              <h2 className="text-3xl font-bold">GNFL ladder and team page</h2>
              <p className="mt-3 text-slate-300">Open the official PlayHQ page below to view fixtures, results and ladder information.</p>
              <div className="mt-6 overflow-hidden rounded-2xl border-2 border-yellow-400/30 bg-slate-950 shadow-lg">
                <iframe
                  title="Brigades PlayHQ Ladder and Fixtures"
                  src={playHqLeague2026}
                  className="h-[560px] w-full"
                />
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-8">
              <div className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Player of the Week / Club Awards</div>
              <div className="space-y-4">
                {awards.map((item) => (
                  <div key={item.title} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950">
                    <img src={item.image} alt={item.name} className="h-44 w-full object-cover" />
                    <div className="p-6">
                      <div className="text-xs uppercase tracking-[0.3em] text-yellow-400">{item.title}</div>
                      <div className="mt-3 text-2xl font-semibold text-white">{item.name}</div>
                      <div className="mt-3 text-sm text-slate-300">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="mb-8">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Club Gallery</div>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Real Brigades moments across the club</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item) => (
              <div key={item.title}>{photoCard(item.src, item.title)}</div>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-slate-900/60">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Fixtures & News</div>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">2026 preview and latest updates</h2>
              </div>
              <a href={playHqLeague2026} target="_blank" rel="noreferrer" className="inline-flex rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10">
                Full League Fixture on PlayHQ
              </a>
            </div>
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <div className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Fixture Preview</div>
                <div className="space-y-4">
                  {fixturePreview.map((item) => (
                    <div key={item.round} className="rounded-3xl border border-white/10 bg-slate-950 p-6">
                      <div className="text-sm uppercase tracking-[0.3em] text-yellow-400">{item.round}</div>
                      <div className="mt-3 text-2xl font-semibold">{item.date}</div>
                      <div className="mt-3 text-slate-300">{item.note}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Latest from Facebook</div>
                  <a href={facebookUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-yellow-300 underline underline-offset-4">
                    Open Facebook Page
                  </a>
                </div>
                <div className="space-y-4">
                  {newsFeed.map((item, index) => (
                    <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-xl">
                      <div className="flex items-center gap-4">
                        <img src={index === 0 ? photos.celebration : index === 1 ? photos.community : photos.hero} alt={item.title} className="h-14 w-14 rounded-2xl object-cover" />
                        <div>
                          <div className="text-lg font-semibold text-white">Brigades Football Club</div>
                          <div className="text-xs uppercase tracking-[0.25em] text-yellow-400">{item.category}</div>
                        </div>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-slate-300">{item.text}</p>
                      <div className="mt-5 flex items-center gap-5 text-sm text-slate-400">
                        <span>👍 Like</span>
                        <span>💬 Comment</span>
                        <span>↗ Share</span>
                      </div>
                    </div>
                  ))}
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-3">
                    <div className="mb-3 rounded-2xl border border-blue-500/30 bg-blue-600/20 px-4 py-2 text-sm font-semibold text-blue-200">
                      Auto Facebook feed
                    </div>
                    <iframe
                      title="Brigades Facebook feed"
                      src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebookUrl)}&tabs=timeline&width=500&height=520&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId`}
                      className="h-[520px] w-full rounded-2xl bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  };

  const renderJuniorPage = () => (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <img src={photos.community} alt="Brigades juniors and community" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-blue-950/45" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">Junior Page</div>
          <h1 className="mt-6 text-4xl font-bold md:text-6xl">Brigades Junior Football</h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-200">Everything for junior families in one place — teams, pathways, contacts and registration access.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={playHqClub} target="_blank" rel="noreferrer" className="rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-slate-950">Junior PlayHQ</a>
            <button onClick={() => setActivePage('home')} className="rounded-2xl border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white">Back to Home</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">Junior Registration</div>
              <h2 className="mt-3 text-2xl font-bold text-white">Join Brigades junior football</h2>
              <p className="mt-3 text-slate-200">Register now through PlayHQ and become part of the Brigades pathway.</p>
            </div>
            <a href={playHqClub} target="_blank" rel="noreferrer" className="inline-flex rounded-2xl bg-white px-5 py-3 font-semibold text-slate-950">
              Register Juniors
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-8">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Junior Teams</div>
            <h2 className="mt-3 text-3xl font-bold">Age groups and development</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {juniorTeams.map((team) => (
                <span key={team} className="rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-200">{team}</span>
              ))}
            </div>
            <p className="mt-6 text-slate-300">Brigades junior football helps young players build skills, confidence, connection and long-term club pride.</p>
          </div>
          <div>{photoCard(photos.community, 'Junior & Club Community', 'min-h-[28rem]')}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div>{photoCard(photos.action, 'Play, Learn, Compete')}</div>
          <div>{photoCard(photos.women, 'Future Pathways')}</div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Junior Committee</div>
          <div className="grid gap-6 md:grid-cols-2">
            {juniorCommittee.map((item) => (
              <div key={item.role} className="rounded-3xl border border-white/10 bg-slate-950 p-6">
                <div className="text-sm uppercase tracking-[0.25em] text-yellow-400">{item.role}</div>
                <div className="mt-3 text-2xl font-semibold">{item.name}</div>
                <div className="mt-3 text-sm text-slate-300">{item.phone}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const renderSeniorPage = () => (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <img src={photos.players} alt="Brigades senior football" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-blue-950/45" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">Senior Page</div>
          <h1 className="mt-6 text-4xl font-bold md:text-6xl">Brigades Senior Football</h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-200">Senior football at Brigades covers Women, Colts, Reserves and League, with fixtures, results, contacts and registrations linked through PlayHQ.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={playHqLeague2026} target="_blank" rel="noreferrer" className="rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-slate-950">League Fixture</a>
            <button onClick={() => setActivePage('home')} className="rounded-2xl border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white">Back to Home</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-8">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Senior Teams</div>
            <h2 className="mt-3 text-3xl font-bold">Women, Colts, Reserves and League</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {teamTile('Women', 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-women/b5540fbd')}
              {teamTile('Colts', 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-colts/29787676')}
              {teamTile('Reserves', 'https://www.playhq.com/afl/org/brigades-football-club/16dbf3ba/great-northern-football-league-2025/teams/brigades-reserves/54ef9888')}
              {teamTile('League', playHqLeague2026)}
            </div>
          </div>
          <div>{photoCard(photos.celebration, 'Premiership Standard', 'min-h-[28rem]')}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div>{photoCard(photos.coach, 'Preparation & Leadership')}</div>
          <div>{photoCard(photos.action, 'On-Field Pressure')}</div>
          <div>{photoCard(photos.women, 'Women’s Program')}</div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Senior Committee</div>
          <div className="grid gap-6 md:grid-cols-3">
            {seniorCommittee.map((item) => (
              <div key={item.role} className="rounded-3xl border border-white/10 bg-slate-950 p-6">
                <div className="text-sm uppercase tracking-[0.25em] text-yellow-400">{item.role}</div>
                <div className="mt-3 text-2xl font-semibold">{item.name}</div>
                <div className="mt-3 space-y-1 text-sm text-slate-300">
                  <div>{item.phone}</div>
                  <div>{item.email}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <img src={logoUrl} alt="Brigades logo" className="h-14 w-14 rounded-xl object-cover" />
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-yellow-400">Brigades Football Club</div>
              <div className="text-lg font-semibold">Pride. Community. Tradition.</div>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white md:hidden"
          >
            Menu
          </button>

          <nav className="hidden flex-wrap gap-2 md:flex">
            {navButton('home', 'Home')}
            {navButton('juniors', 'Junior Page')}
            {navButton('seniors', 'Senior Page')}
          </nav>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navButton('home', 'Home')}
              {navButton('juniors', 'Junior Page')}
              {navButton('seniors', 'Senior Page')}
            </div>
          </div>
        )}
      </header>

      {activePage === 'home' && renderHomePage()}
      {activePage === 'juniors' && renderJuniorPage()}
      {activePage === 'seniors' && renderSeniorPage()}

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-yellow-400">Brigades Football Club</div>
            <div className="mt-3 text-sm text-slate-400">Community football, proud history and strong pathways from juniors through to senior grades.</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Quick Links</div>
            <div className="mt-3 space-y-2 text-sm text-slate-400">
              <div>PlayHQ Registrations</div>
              <div>League Fixture</div>
              <div>Junior Page</div>
              <div>Senior Page</div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Club Details</div>
            <div className="mt-3 space-y-2 text-sm text-slate-400">
              <div>Geraldton, Western Australia</div>
              <div>GBSC Sports Park</div>
              <div>brigadesfc@gmail.com</div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Sponsors</div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-3">
              <div className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">Sponsor Carousel</div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {sponsors.map((item) => (
                  <a key={item.name} href={item.url} target="_blank" rel="noreferrer" className="min-w-[120px] rounded-xl bg-white p-3">
                    <img src={item.logo} alt={item.name} className="h-8 w-auto object-contain" />
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-yellow-300 underline underline-offset-4">Facebook</a>
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-yellow-300 underline underline-offset-4">Instagram</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-4 text-center text-sm text-slate-500">
          © 2026 Brigades Football Club. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
