import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** תווית-על מחקרית (mono, אותיות גדולות) מעל כותרות מקטעים */
export default function Eyebrow({ children, className }: Props) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
