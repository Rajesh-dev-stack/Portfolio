export interface Certificate {
  title: string;
  issuer: string;
  category: string;
  image: string;
  date?: string;
  verify?: string;
}
export const certificates: Certificate[] = [
  {
    title: "Python Full Course Online - Complete Beginner to Advanced",
    issuer: "GeeksforGeeks",
    category: "Programming",
    image: "python",
    verify:
      "https://media.geeksforgeeks.org/courses/certificates/b3d9a467289c39737935c8c9ae9df71a.pdf",
  },
  {
    title: "Internship in Cyber Smart AI Prime (4 Weeks)",
    issuer: "NIIT Foundation · Cyber Suraksha Plus Program",
    category: "Cybersecurity",
    image: "niit",
    date: "20 Nov 2026",
  },
];
