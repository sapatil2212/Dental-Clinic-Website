export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
}

export const blogsData: BlogPost[] = [
  {
    id: "oral-hygiene-guide",
    title: "The Ultimate Guide to Daily Oral Hygiene: Tips from Dr. Monika Masal",
    excerpt: "Maintaining a bright, healthy smile goes beyond just brushing twice a day. Learn key hygiene routines to keep dental cavities and gum problems away.",
    content: "Proper dental hygiene is vital for maintaining healthy teeth and gums. Brushing at least twice daily with fluoride toothpaste, flossing to remove food debris from tight spaces, and finishing with an alcohol-free antiseptic mouthwash is the gold standard. Dr. Monika Masal recommends changing your toothbrush every 3 months and paying special attention to brushing your tongue, which harbors a large percentage of oral bacteria. In addition to daily brushing, professional cleanings every six months are essential for clearing calcified tartar.",
    category: "Hygiene",
    readTime: "4 min read",
    date: "May 15, 2026",
    author: "Dr. Monika Masal"
  },
  {
    id: "bleeding-gums-warning",
    title: "Why You Should Never Ignore Bleeding Gums",
    excerpt: "If your gums bleed when brushing, it could be an early warning sign of gum disease. Discover what causes it and how it can be reversed.",
    content: "Bleeding gums are often the first sign of gingivitis, a mild form of gum disease caused by plaque buildup. If left untreated, gingivitis can progress to periodontitis, which damages the jawbone and can lead to tooth loss. Gum health is also closely linked to systemic health, including cardiovascular health. Professional scaling, proper brushing techniques, and vitamin-rich diets can restore healthy gums. Don't wait for pain to visit the clinic; bleeding is a cry for help from your gums.",
    category: "Gum Health",
    readTime: "5 min read",
    date: "April 28, 2026",
    author: "Dr. Monika Masal"
  },
  {
    id: "painless-root-canal",
    title: "Painless Root Canals: Dispelling the Common Myths",
    excerpt: "Afraid of getting a root canal? Modern dental technology has transformed this procedure. Find out why it's nothing to fear.",
    content: "Root canals have historically had a scary reputation, but today's technology tells a completely different story. With advanced localized numbing agents, computerized rotary instrumentation, and apex locators, modern endodontic therapy is no more painful than receiving a basic filling. In fact, a root canal is a pain-relieving procedure designed to eliminate the severe throbbing ache caused by deep tooth decay and save your natural tooth from extraction.",
    category: "Treatments",
    readTime: "6 min read",
    date: "March 12, 2026",
    author: "Dr. Monika Masal"
  }
];
