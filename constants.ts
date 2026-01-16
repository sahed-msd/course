
export const SESSION_TIMEOUT_MS = 3600000; // 1 hour
export const WATERMARK_MOVE_INTERVAL_MS = 10000; // 10 seconds
export const MAX_DEVICES_PER_USER = 2;

export const MOCK_VIDEOS = [
  {
    id: 'vid_1',
    title: 'Advanced System Architecture',
    thumbnail: 'https://picsum.photos/seed/arch/800/450',
    duration: '12:45',
    driveId: 'drive_file_001',
    description: 'A deep dive into scalable backend systems and distributed databases.'
  },
  {
    id: 'vid_2',
    title: 'Cybersecurity Fundamentals',
    thumbnail: 'https://picsum.photos/seed/sec/800/450',
    duration: '25:10',
    driveId: 'drive_file_002',
    description: 'Understanding the core principles of defensive programming and network security.'
  },
  {
    id: 'vid_3',
    title: 'Full-Stack Deployment Guide',
    thumbnail: 'https://picsum.photos/seed/deploy/800/450',
    duration: '18:20',
    driveId: 'drive_file_003',
    description: 'Learn how to deploy modern React and Node.js applications with CI/CD pipelines.'
  }
];
