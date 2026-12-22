import { Database, Layers, type LucideIcon, MonitorSmartphone, PanelsTopLeft, Plug, Server } from "lucide-react";

export const services: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Frontend Development", text: "Component-based interfaces in React.js and Next.js, with state that stays easy to follow.", icon: PanelsTopLeft },
  { title: "Backend Development", text: "Server logic, sign-in and permissions in Node.js, Python or Ruby on Rails.", icon: Server },
  { title: "API Integration", text: "REST APIs designed and connected, including third-party services.", icon: Plug },
  { title: "Responsive Web Design", text: "Layouts planned for phones first, then tablets and wide screens.", icon: MonitorSmartphone },
  { title: "Database Integration", text: "Schemas, relations and queries in PostgreSQL, MySQL and MongoDB.", icon: Database },
  { title: "Full-Stack Web Applications", text: "All of the above as one product, from first sketch to deployment.", icon: Layers },
];
