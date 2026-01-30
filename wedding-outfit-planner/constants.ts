import { User, WeddingEvent, Task, TaskStatus, ChatMessage } from './types';

export const INITIAL_USERS: User[] = [
  { id: 'anu', name: 'Anu', password: 'Anu@2304', profilePic: 'https://picsum.photos/seed/anu/200', isAdmin: true },
  { id: 'kittu', name: 'Kittu', password: 'password123', profilePic: 'https://picsum.photos/seed/kittu/200', isAdmin: false },
  { id: 'gullu', name: 'Gullu', password: 'password123', profilePic: 'https://picsum.photos/seed/gullu/200', isAdmin: false },
  { id: 'mom', name: 'Mom', password: 'password123', profilePic: 'https://picsum.photos/seed/mom/200', isAdmin: false },
  { id: 'dad', name: 'Dad', password: 'password123', profilePic: 'https://picsum.photos/seed/dad/200', isAdmin: false },
  { id: 'di', name: 'Di', password: 'password123', profilePic: 'https://picsum.photos/seed/di/200', isAdmin: false },
  { id: 'mummyji', name: 'Mummy Ji', password: 'password123', profilePic: 'https://picsum.photos/seed/mummyji/200', isAdmin: false },
];

export const WEDDING_EVENTS_NAMES = ['Tilak', 'Engagement', 'Haldi', 'Mehndi', 'JaiMala', 'Phere'];

export const INITIAL_EVENTS: WeddingEvent[] = WEDDING_EVENTS_NAMES.map(name => ({
  id: name.toLowerCase().replace(' ', '-'),
  name,
  brideOutfits: [],
  groomOutfits: [],
}));

export const INITIAL_TASKS: Task[] = [
    {
        id: 'task-1',
        title: 'Finalize the Bride\'s Haldi outfit jewelry.',
        assignedBy: 'anu',
        assignedTo: 'di',
        status: TaskStatus.PENDING,
        completionImages: [],
        createdAt: Date.now() - 200000,
    },
    {
        id: 'task-2',
        title: 'Get measurements for Groom\'s Phere sherwani.',
        assignedBy: 'mom',
        assignedTo: 'dad',
        status: TaskStatus.PENDING,
        completionImages: [],
        createdAt: Date.now() - 100000,
    }
];

export const INITIAL_MESSAGES: ChatMessage[] = [
    { id: 'msg1', senderId: 'anu', text: 'Hey everyone! Let\'s get started with planning! 🥳', timestamp: Date.now() - 100000 },
    { id: 'msg2', senderId: 'di', text: 'So excited! I have some ideas for the Mehndi outfits.', timestamp: Date.now() - 50000 },
];