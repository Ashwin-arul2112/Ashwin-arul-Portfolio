/** Every page of the site, in order. Used by the sitemap and page metadata. */
export const ROOMS = [
  { id: "home", path: "/" },
  { id: "about", path: "/about" },
  { id: "education", path: "/education" },
  { id: "work", path: "/work" },
  { id: "skills", path: "/skills" },
  { id: "projects", path: "/projects" },
  { id: "contact", path: "/contact" },
];

export const roomById = (id) => ROOMS.find((room) => room.id === id);
