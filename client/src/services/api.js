export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const currentUser = { name: "Arssie", email: "arssie@gmail.com" };

export const memories = [
  { id: "1", title: "Baguio trip 2026", description: "Pine trees, strawberry taho, and too many sweaters.", photos: 42, members: 5, tone: 0, owner: "Arssie" },
  { id: "2", title: "Block C barkada", description: "Everything from sophomore year onward.", photos: 118, members: 9, tone: 1, owner: "Arssie" },
  { id: "3", title: "Lola's birthday", description: "Eighty years, four generations.", photos: 27, members: 14, tone: 2, owner: "Arssie" },
];

export const sharedMemories = [
  { id: "4", title: "Thesis survival", description: "Late nights and cold coffee.", photos: 63, members: 4, tone: 3, owner: "Mika Santos" },
  { id: "5", title: "Siargao batch trip", description: "Surf, sun, and sunburn.", photos: 89, members: 7, tone: 1, owner: "Paolo Reyes" },
];

const captions = ["Sunrise at the viewpoint", "Late dinner", "Group shot, finally", "Rainy jeepney ride", "Pasalubong haul", "Someone fell asleep", "Beach day", "Karaoke night", "Road trip snacks", "Golden hour", "Cousins reunion", "Last night"];
export const photos = captions.map((caption, i) => ({
  id: i + 1, caption, tone: i % 4, tall: i % 3 === 0,
  by: ["Arssie", "Kim Panlilio", "Yenzi Marie", "Jill Payad"][i % 4], date: `2026-0${(i % 9) + 1}-1${i % 9}`,
}));

export const members = [
  { name: "Arssie", role: "Owner" }, { name: "Kim Panlilio", role: "Member" },
  { name: "Yenzi Marie", role: "Member" }, { name: "Jill Payad", role: "Member" },
];

export const invitations = [
  { id: 1, page: "Thesis survival", from: "Mika Santos", date: "Dec 3" },
  { id: 2, page: "Siargao batch trip", from: "Paolo Reyes", date: "Dec 1" },
];

export const notifications = [
  { id: 1, text: "Mika added 6 photos to Baguio trip 2026", time: "2h ago", unread: true },
  { id: 2, text: "Paolo invited you to Siargao batch trip", time: "1d ago", unread: true },
  { id: 3, text: "Jem accepted your invitation", time: "3d ago", unread: false },
];

export const users = [
  { id: 1, name: "Mika Santos", email: "mika@gmail.com", joined: "2026-10-02", status: "ACTIVE" },
  { id: 2, name: "Paolo Reyes", email: "paolo@gmail.com", joined: "2026-10-09", status: "ACTIVE" },
  { id: 3, name: "Jem Cruz", email: "jem@gmail.com", joined: "2026-11-14", status: "SUSPENDED" },
];

export const reports = [
  { id: "R-101", reason: "Inappropriate photo", memory: "Siargao batch trip", reporter: "Mika Santos", status: "OPEN" },
  { id: "R-102", reason: "Spam captions", memory: "Block C barkada", reporter: "Jem Cruz", status: "RESOLVED" },
];

export const feedback = [
  { id: 1, user: "Mika Santos", rating: 5, text: "Love the shared pages. Would be nice to download all photos." },
  { id: 2, user: "Paolo Reyes", rating: 4, text: "Uploading many photos at once is a bit slow." },
];

export const supportChats = [
  { id: 1, user: "Mika Santos", status: "OPEN", messages: [{ from: "user", text: "I can't accept my invitation." }, { from: "admin", text: "Thanks, checking now." }] },
  { id: 2, user: "Jem Cruz", status: "OPEN", messages: [{ from: "user", text: "Why was my account suspended?" }] },
];

export const stats = { users: 128, memories: 54, photos: 2310, openReports: 3 };
