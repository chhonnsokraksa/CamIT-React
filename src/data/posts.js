export const posts = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    alt: "React.js",
    category: "Frontend",
    title: "How to Transition from HTML & CSS to React.js",
    excerpt:
      "A practical step-by-step guide to breaking static HTML templates into clean, reusable React components.",
    author: "Kim Seng",
    readTime: "5 min read",
    date: "Nov 15, 2026",
    content: [
      "Moving from static HTML, CSS, and vanilla JavaScript to React.js can feel overwhelming at first, but the core idea is simple: split your page into small, reusable building blocks called components.",
      "Start by identifying repeating UI sections—such as your navigation bar, course cards, footer, and feedback boxes. Instead of copying and pasting the same HTML block eight times, create one CourseCard component and pass data into it using props.",
      "Next, replace manual DOM manipulation (document.querySelector and innerHTML) with React state (useState). Whenever a user types in a search box or clicks a category filter button, React automatically re-renders only the matching items.",
      "Finally, connect React Router so visitors can move smoothly between your Home page, All Courses, Course Details, and Admin Dashboard without full-page browser reloads.",
    ],
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&q=80",
    alt: "Git",
    category: "Tools",
    title: "Why Every Developer Should Master Git & GitHub",
    excerpt:
      "Version control is essential for teamwork, portfolios, and keeping every project change safe.",
    author: "Sothearith",
    readTime: "4 min read",
    date: "Nov 10, 2026",
    content: [
      "Whether you are building a solo student project or collaborating with a team, Git is the safety net that protects every line of code you write.",
      "With Git, you can create separate branches for new features—like adding authentication or a dark mode toggle—without risking your working main branch. If something breaks, you can roll back to a clean commit in seconds.",
      "Pushing your repositories to GitHub also builds a live portfolio for internships and tech interviews, and lets you deploy updates automatically to platforms like Vercel every time you run git push.",
    ],
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
    alt: "UX/UI",
    category: "Design",
    title: "Designing User-Friendly Interfaces with UX/UI Principles",
    excerpt:
      "Learn spacing, color contrast, and typography rules that make web applications intuitive and enjoyable.",
    author: "Sreng Chipor",
    readTime: "6 min read",
    date: "Nov 05, 2026",
    content: [
      "Great software is not just about clean backend logic—users judge an application within seconds based on clarity, spacing, and visual hierarchy.",
      "Use consistent padding and margins so cards and buttons have room to breathe. Keep primary actions (like 'Enroll Now' or 'Add Course') high-contrast, while secondary metadata stays subtle.",
      "Always test your design in both Light Mode and Dark Mode to ensure text remains legible and form inputs stay clearly defined across every screen size.",
    ],
  },
];