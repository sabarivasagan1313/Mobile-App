import { Message, MessageStatus } from "@/types";
import { chats } from "./chats";

const now = Date.now();
const min = 60 * 1000;
const hr = 60 * min;
const day = 24 * hr;

const TEXT_SAMPLES = [
  "Hey! Are we still on for the hike Saturday?",
  "Yes! I was thinking we start early, maybe 7am to beat the heat.",
  "Sounds perfect, see you then!",
  "Did you get a chance to look at the file I sent?",
  "Not yet, will do it after lunch.",
  "No rush, just checking in.",
  "Haha that's hilarious 😂",
  "I can't believe that actually happened",
  "Let's meet at the usual spot",
  "Running about 10 minutes late, sorry!",
  "No worries, take your time",
  "Just landed, on my way now",
  "Can you send the address again?",
  "Sure, sending it now",
  "Thanks so much for your help today",
  "Anytime! Glad it worked out",
  "Did you see the game last night?",
  "Yes! What an ending",
  "We should grab coffee sometime this week",
  "I'm free Thursday afternoon",
  "Thursday works for me too",
  "Perfect, let's do 3pm",
  "Sent you the updated doc",
  "Got it, reviewing now",
  "Looks great, just one small comment",
  "Fixed it, take another look",
  "All good now, thanks!",
  "Happy birthday! Hope you have a great day 🎉",
  "Thank you so much!",
  "Of course! Let's celebrate soon",
  "Are you around this weekend?",
  "Yeah should be free Saturday",
  "Let's plan something then",
  "Sounds good, I'll text you",
  "Meeting got moved to 4pm",
  "Thanks for the heads up",
  "Can you pick up milk on your way back?",
  "Sure thing",
  "Also grab some bread if they have it",
  "Will do",
  "That presentation went really well",
  "Thanks, I was nervous about it",
  "Didn't show at all, you nailed it",
  "That means a lot, thank you",
  "Let me know when you're free to call",
  "How about now?",
  "Calling you in 2 minutes",
  "Perfect",
  "Last one for today, good night!",
  "Good night! Talk tomorrow",
];

const STATUS_CYCLE: MessageStatus[] = ["sent", "delivered", "read"];

export function generateMessages(chatId: string): Message[] {
  const chat = chats.find((c) => c.id === chatId);
  const senderName = chat?.name ?? "Unknown";
  const messages: Message[] = [];

  let cursor = now - 4 * day;

  for (let i = 0; i < TEXT_SAMPLES.length; i++) {
    const isOutgoing = i % 2 === 1;
    cursor += min * (3 + Math.floor(Math.random() * 40));
    // occasionally jump forward a day to create separators
    if (i > 0 && i % 13 === 0) cursor += day - hr * 6;

    messages.push({
      id: `${chatId}-m${i + 1}`,
      chatId,
      type: "text",
      text: TEXT_SAMPLES[i],
      senderId: isOutgoing ? "me" : chatId,
      senderName: isOutgoing ? "You" : senderName,
      isOutgoing,
      timestamp: Math.min(cursor, now),
      status: isOutgoing ? STATUS_CYCLE[i % STATUS_CYCLE.length] : "read",
      replyToId: i === 2 ? (messages[0]?.id ?? null) : null,
      starred: i === 4 || i === 27,
    });
  }

  // sprinkle in an image message and a voice message
  messages.splice(6, 0, {
    id: `${chatId}-img1`,
    chatId,
    type: "image",
    imageUri: "https://picsum.photos/seed/" + chatId + "/900/1200",
    senderId: chatId,
    senderName,
    isOutgoing: false,
    timestamp: messages[5].timestamp + min * 2,
    status: "read",
    replyToId: null,
    starred: false,
  });

  messages.splice(20, 0, {
    id: `${chatId}-voice1`,
    chatId,
    type: "voice",
    voiceDurationSec: 18,
    senderId: "me",
    senderName: "You",
    isOutgoing: true,
    timestamp: messages[19].timestamp + min * 3,
    status: "delivered",
    replyToId: null,
    starred: false,
  });

  return messages.sort((a, b) => a.timestamp - b.timestamp);
}
