import { Chat } from "@/types";

const now = Date.now();
const min = 60 * 1000;
const hr = 60 * min;
const day = 24 * hr;

const NAMES = [
  "Ava Thompson",
  "Marcus Lee",
  "Priya Nair",
  "Design Team",
  "Sam Okafor",
  "Liam Carter",
  "Noah Bennett",
  "Emma Wilson",
  "Olivia Brown",
  "Ethan Davis",
  "Sophia Martinez",
  "Family Group 👨‍👩‍👧",
  "Mia Garcia",
  "Lucas Rodriguez",
  "Isabella Clark",
  "Work Standup",
  "Henry Walker",
  "Grace Hall",
  "Jack Young",
  "Chloe King",
];

const MESSAGES = [
  "Sounds perfect, see you then!",
  "Can you send the file when you get a chance?",
  "Haha that's hilarious 😂",
  "Uploaded the new mockups",
  "🎤 Voice message",
  "📷 Photo",
  "Let's meet at 5pm instead",
  "Thanks so much for your help!",
  "Are we still on for tomorrow?",
  "I'll call you in 10 minutes",
  "Just landed, on my way",
  "Don't forget the meeting at 3",
  "Yes, that works for me",
  "Can you review this before EOD?",
  "Happy birthday! 🎉",
  "See you at the office",
  "Let me check and get back to you",
  "Great job on the presentation",
  "Running a bit late, sorry!",
  "Perfect, thank you!",
];

export const chats: Chat[] = NAMES.map((name, i) => {
  const seedImg = (i % 70) + 1;
  return {
    id: `chat${i + 1}`,
    name,
    avatar: `https://i.pravatar.cc/150?img=${seedImg}`,
    lastMessage: MESSAGES[i % MESSAGES.length],
    timestamp:
      now - (i + 1) * (i % 5 === 0 ? day : i % 3 === 0 ? hr * 3 : min * 12),
    unreadCount: i % 4 === 0 ? Math.ceil(Math.random() * 9) : 0,
    muted: i % 6 === 0,
    pinned: i < 2,
    archived: i === 19,
    online: i % 3 === 0,
    verified: i === 3 || i === 15,
    isGroup:
      name.includes("Team") ||
      name.includes("Group") ||
      name.includes("Standup"),
    status:
      i % 4 === 1
        ? "typing"
        : i % 3 === 0
          ? "read"
          : i % 2 === 0
            ? "delivered"
            : "sent",
    isLastMessageMine: i % 3 === 0,
  };
});
