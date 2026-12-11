// ─── Hutano screenshots (iOS app) ───
import hutanoRings from './assets/hutano-rings.webp';
import hutanoMacros from './assets/hutano-macros.webp';
import hutanoActivities from './assets/hutano-activities.webp';
import hutanoLeaderboard from './assets/hutano-leaderboard.webp';
// ─── NetCase screenshots (web app) ───
import netcaseCases from './assets/netcase-demo-cases.webp';
import netcaseTeam from './assets/netcase-demo-team.webp';
import netcaseRouting from './assets/netcase-demo-routing.webp';
import netcaseTracking from './assets/netcase-demo-tracking.webp';
// ─── RightBudget screenshots (SwiftUI app) ───
import rightbudgetHome from './assets/rightbudget-home.png';
import rightbudgetSpending from './assets/rightbudget-spending.png';
import rightbudgetBills from './assets/rightbudget-bills.png';
import rightbudgetDebt from './assets/rightbudget-debt.png';
// ─── Lift Log (IRONLOG) screenshots (React Native app) ───
import liftlogPlates from './assets/liftlog-barbell.webp';
import liftlogSession from './assets/liftlog-sets.webp';
import liftlogProgress from './assets/liftlog-ledger.webp';
import liftlogHistory from './assets/liftlog-history.webp';
import liftlogSaved from './assets/liftlog-routines.webp';
// ─── Cal Note screenshots (React Native app) ───
import calnoteDiary from './assets/calnote-diary.webp';
import calnoteFoods from './assets/calnote-foods.webp';
import calnoteTrends from './assets/calnote-trends.webp';
export const projects = [
  {
    title: 'NetCase',
    status: 'Complete',
    description:
      'A case management and delivery platform. Office staff resolve customer cases, plan routes by postcode and follow drivers live on a map. Drivers see their assigned jobs and share GPS updates through SignalR.',
    tags: ['C# / .NET', 'React', 'TypeScript', 'SignalR', 'Mapbox', 'PostgreSQL', 'Docker'],
    codeUrls: [{ label: 'GitHub', url: 'https://github.com/M-K-B' }],
    liveUrl: 'https://netcase.michaelbradshaw.dev/',
    screenshots: [netcaseRouting, netcaseCases, netcaseTeam, netcaseTracking],
    media: 'grid',
    type: 'Full-stack · Logistics',
    tile: 'lead',
  },
  {
    title: 'RightBudget',
    status: 'In progress',
    description:
      'A native iOS budgeting app that shows what’s safe to spend after bills. Track spending by category, set an emergency fund target and compare debt payoff strategies. Built with SwiftUI and shipped to TestFlight.',
    tags: ['Swift', 'SwiftUI', 'iOS', 'Charts', 'TestFlight'],
    codeUrls: [{ label: 'GitHub', url: 'https://github.com/M-K-B' }],
    screenshot: rightbudgetHome,
    // Home safe-to-spend → spending donut → bills week strip → debt projection
    screenshots: [rightbudgetHome, rightbudgetSpending, rightbudgetBills, rightbudgetDebt],
    media: 'phones',
    type: 'Mobile · iOS Native',
    tile: 'tall',
  },
  {
    title: 'Lift Log',
    status: 'In progress',
    description:
      'Lift Log (IRONLOG) records sets, reps and plate calculations as you train. Save a routine to repeat next week, or review sessions and hours in the progress ledger.',
    tags: ['React Native', 'TypeScript', 'Expo', 'Convex', 'Flutter'],
    codeUrls: [{ label: 'GitHub', url: 'https://github.com/M-K-B' }],
    sampleData: true,
    screenshots: [liftlogPlates, liftlogSession, liftlogProgress, liftlogHistory, liftlogSaved],
    media: 'phones',
    type: 'Mobile · Cross-platform',
    tile: 'wide',
  },
  {
    title: 'Cal Note',
    status: 'In progress',
    description:
      'A food diary for quick entries, portion adjustments and calorie trends. One account connects Cal Note, Lift Log and Hutano through a shared Convex backend.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Convex'],
    codeUrls: [{ label: 'GitHub', url: 'https://github.com/M-K-B' }],
    sampleData: true,
    screenshots: [calnoteDiary, calnoteFoods, calnoteTrends],
    media: 'phones',
    type: 'Mobile · Cross-platform',
    tile: 'diary',
  },
  {
    title: 'Hutano',
    status: 'In progress',
    description:
      'Hutano brings steps, nutrition and workouts into one daily overview. Track an outdoor session with GPS, review your activity streak or compare step counts with friends. These close-ups show the dashboard and friends leaderboard.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Mapbox'],
    codeUrls: [{ label: 'GitHub', url: 'https://github.com/M-K-B' }],
    sampleData: true,
    screenshots: [hutanoRings, hutanoLeaderboard, hutanoMacros, hutanoActivities],
    media: 'phones',
    type: 'Mobile · Cross-platform',
    tile: 'contact-sheet',
  },
  {
    title: 'RESTful Currency API',
    status: 'Complete',
    description:
      'RESTful API for accessing real-time currency exchange rates. Built with Koa.js and a MySQL database, supporting currency retrieval, conversion, and flexible response formats.',
    tags: ['Node.js', 'Koa.js', 'MySQL', 'REST API'],
    demoUrl: 'https://youtu.be/r2ETrv2pbP4',
    screenshot: null,
    type: 'Backend · API',
  },
  {
    title: '.NET MAUI Parking App',
    status: 'Complete',
    description:
      'Online parking application built with .NET MAUI, integrating Supabase for authentication, data storage, and real-time updates. Targets a seamless cross-platform mobile experience.',
    tags: ['.NET MAUI', 'Supabase', 'C#', 'Cross-platform'],
    demoUrl: 'https://youtu.be/RI6kMXlcTUk',
    screenshot: null,
    type: 'Mobile · Cross-platform',
  },
  {
    title: 'Heart Rate Sensor',
    status: 'Complete',
    description:
      'Hardware project integrating an Arduino with Circuit Board 7 and the APDS-9008 light photo sensor. Programmed in C++ to measure and display heart rate data in real time.',
    tags: ['Arduino', 'C++', 'IoT', 'Hardware'],
    demoUrl: 'https://youtube.com/shorts/CUWScZbX1ck',
    screenshot: null,
    type: 'Hardware · IoT',
  },
];
