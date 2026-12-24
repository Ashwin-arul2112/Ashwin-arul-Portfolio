import { ArrowUpRight } from "lucide-react";

export default function LogoCredit({ designer }) {
  if (!designer) return null;
  return (
    <p className="logo-credit">
      Logo by{" "}
      <a href={designer.url} target="_blank" rel="noreferrer">
        {designer.name} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </p>
  );
}
