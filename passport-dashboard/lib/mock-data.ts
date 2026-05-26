export const MOCK_POSTS = [
  {
    id: "1",
    platform: "reddit",
    author: "traveler99",
    originalText: "I applied for a passport renewal 3 weeks ago in tatkal and it's still stuck at 'processing'. Is anyone else facing this issue? I have a flight in 10 days.",
    summary: "User's Tatkal passport renewal is delayed, causing anxiety about an upcoming flight.",
    sentiment: "negative",
    category: "Tatkal",
    engagement: { likes: 45, comments: 12 },
    postedAt: "2026-05-25T14:30:00Z",
    translation: "मैंने 3 हफ्ते पहले तत्काल में पासपोर्ट नवीनीकरण के लिए आवेदन किया था और यह अभी भी 'प्रोसेसिंग' पर अटका हुआ है। 10 दिनों में मेरी उड़ान है।"
  },
  {
    id: "2",
    platform: "youtube",
    author: "VisaHacks",
    originalText: "Great news! The government just announced a new streamlined process for student visa applicants. Watch this video to learn how to apply faster.",
    summary: "Government announced a new, faster application process for student visas.",
    sentiment: "positive",
    category: "Government Announcements",
    engagement: { likes: 1205, comments: 89 },
    postedAt: "2026-05-26T09:15:00Z",
    translation: "बड़ी खबर! सरकार ने अभी छात्र वीजा आवेदकों के लिए एक नई सुव्यवस्थित प्रक्रिया की घोषणा की है।"
  },
  {
    id: "3",
    platform: "reddit",
    author: "anonymous_user",
    originalText: "Just got my police verification done today. The officer was very polite and the whole process took only 15 minutes. Hoping to get the passport dispatched soon.",
    summary: "User had a smooth and quick police verification experience for their passport.",
    sentiment: "positive",
    category: "Personal Experience",
    engagement: { likes: 234, comments: 15 },
    postedAt: "2026-05-24T11:00:00Z"
  },
  {
    id: "4",
    platform: "reddit",
    author: "scam_alert",
    originalText: "Warning: There's a fake website claiming to provide passport appointments for $50. Do not use them! Only use the official government portal.",
    summary: "Warning about a fraudulent website charging money for passport appointments.",
    sentiment: "negative",
    category: "Scam/Fraud",
    engagement: { likes: 890, comments: 112 },
    postedAt: "2026-05-23T08:20:00Z"
  }
];

export const MOCK_STATS = {
  totalPosts: 1245,
  positiveSentiment: 45,
  negativeSentiment: 35,
  neutralSentiment: 20,
  mostActivePlatform: "Reddit"
};
