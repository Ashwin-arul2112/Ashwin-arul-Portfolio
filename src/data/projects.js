// `tryIt` picks the interactive demo shown for a project (see components/ProjectStage.jsx).
// Leave `tryIt` out to show only the screenshot. Add `demo: "https://…"` for a live link.
// `plainTitle`, `plain` and `hint` are the everyday-words version.
export const projects = [
  {
    title: "TamilNet for Kids",
    plainTitle: "Learn Tamil letters",
    plain: "A learning app for children. They write a Tamil letter by hand, and the app recognises it straight away.",
    hint: "Your turn: draw over the letter.",
    description: "Built a CNN-based system that recognizes handwritten Tamil characters in real time, with a child-friendly interface for interactive learning.",
    tech: ["HTML", "CSS", "JavaScript","Python","MongoDB"],
    image: "/project/img1.png",
    tryIt: "trace",
    github: "https://github.com/Ashwin-arul2112/Tamil-Net-for-kids",
  },
  {
    title: "Image Encryption and Decryption System",
    plainTitle: "Lock a picture",
    plain: "It locks a picture with a password. Without the right password, all anyone sees is noise.",
    hint: "Your turn: lock the picture, then try a wrong password.",
    description: "Developed a secure image encryption and decryption application with password protection.",
    tech: ["Python"],
    image: "/project/img2.png",
    tryIt: "cipher",
    github: "https://github.com/Ashwin-arul2112/Image-encryption-system"
  },
  {
    title: "URL Threat Analyzer",
    plainTitle: "Spot a bad link",
    plain: "Some links lead to fake websites that steal passwords. This app checks a link and warns you before you open it.",
    hint: "Your turn: check a link. Try the safe one, then the risky one.",
    description: "A full-stack web application that detects malicious URLs using machine learning, feature analysis, and real-time WHOIS/HTTP scanning, with results displayed on an interactive dashboard.",
    tech: ["HTML", "CSS", "JavaScript","Python","MongoDB"],
    image: "/project/img3.png",
    tryIt: "scan",
    github: "https://github.com/Ashwin-arul2112/URL-Threat-Analyzer"
  },
];
