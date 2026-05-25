export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  treatmentVisited?: string;
  date: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "review-1",
    name: "Shivaraj Vadgeri",
    initials: "SV",
    rating: 5,
    text: "I was really nervous about the procedure, but Dr. Monika explained everything in detail. Very cheerful and satisfied with the treatment.",
    treatmentVisited: "Root Canal Treatment",
    date: "2 months ago"
  },
  {
    id: "review-2",
    name: "karan kayastha",
    initials: "KK",
    rating: 5,
    text: "Got my fillings done here, and I’m really happy with the job. Definitely recommend!",
    treatmentVisited: "Dental Fillings",
    date: "3 weeks ago"
  },
  {
    id: "review-3",
    name: "Rachana Baswar",
    initials: "RB",
    rating: 5,
    text: "Clinic is very clean, advanced and hygienic. Highly recommended.",
    treatmentVisited: "Teeth Cleaning & Polishing",
    date: "1 month ago"
  },
  {
    id: "review-4",
    name: "Yogesh Birajdar",
    initials: "YB",
    rating: 5,
    text: "Very nice clinic. Affordable one.",
    treatmentVisited: "Dental Checkup",
    date: "4 months ago"
  },
  {
    id: "review-5",
    name: "Siddheshwar Kore",
    initials: "SK",
    rating: 5,
    text: "Excellent counselling and service by doctor. Well equipped and hygienic.",
    treatmentVisited: "Dental X-Ray & Checkup",
    date: "2 months ago"
  },
  {
    id: "review-6",
    name: "Ramesh Masal",
    initials: "RM",
    rating: 5,
    text: "Excellent clinic and very cooperative and humble staff.",
    treatmentVisited: "Dentures & Bridges",
    date: "6 months ago"
  },
  {
    id: "review-7",
    name: "Vinayak",
    initials: "V",
    rating: 5,
    text: "Doctors and staff were very professional and kind.",
    treatmentVisited: "Tooth Extraction",
    date: "5 months ago"
  },
  {
    id: "review-8",
    name: "Nitin Patil",
    initials: "NP",
    rating: 5,
    text: "Highly recommended dental clinic in Sangli. Dr. Monika is very patient and expert at what she does.",
    treatmentVisited: "Cosmetic Dentistry",
    date: "1 month ago"
  }
];
