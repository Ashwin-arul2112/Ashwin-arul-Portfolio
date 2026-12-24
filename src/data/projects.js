// `tryIt` picks the interactive demo shown for a project (see components/ProjectStage.jsx).
// Leave `tryIt` out to show only the screenshot. Add `demo: "https://…"` for a live link.
// `plainTitle`, `plain` and `hint` are the everyday-words version.
export const projects = [
  {
    title: "TamilNet for Kids",
    plainTitle: "Learn Tamil letters",
    plain: "Kids write a Tamil letter, and the app reads it instantly.",
    hint: "Your turn: draw over the letter.",
    description: "A CNN that recognises handwritten Tamil characters in real time, in a child-friendly app.",
    tech: ["HTML", "CSS", "JavaScript","Python","MongoDB"],
    image: "/project/img1.png",
    tryIt: "trace",
    preview: "Trace a Tamil letter and see how much of its shape you covered.",
    github: "https://github.com/Ashwin-arul2112/Tamil-Net-for-kids",
  },
  {
    title: "Image Encryption and Decryption System",
    plainTitle: "Lock a picture",
    plain: "Lock a picture with a password. Wrong password? Just noise.",
    hint: "Your turn: lock it, then try a wrong password.",
    description: "Developed a secure image encryption and decryption application with password protection.",
    tech: ["Python"],
    image: "/project/img2.png",
    tryIt: "cipher",
    preview: "Scramble a sample image with a password and try to restore it. This demo is for illustration only.",
    github: "https://github.com/Ashwin-arul2112/Image-encryption-system"
  },
  {
    title: "URL Threat Analyzer",
    plainTitle: "Spot a bad link",
    plain: "Paste a link, and it warns you if it’s a trap.",
    hint: "Your turn: try the safe link, then the risky one.",
    description: "Detects malicious URLs with machine learning, feature analysis and live WHOIS/HTTP scans, shown on a dashboard.",
    tech: ["HTML", "CSS", "JavaScript","Python","MongoDB"],
    image: "/project/img3.png",
    tryIt: "scan",
    preview: "Explore warning signs in a URL. The demo checks the text locally without visiting the link.",
    github: "https://github.com/Ashwin-arul2112/URL-Threat-Analyzer"
  },
];
