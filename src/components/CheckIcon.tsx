import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckIconProps = {
  className?: string;
};

const CheckIcon = ({ className }: CheckIconProps) => (
  <Check
    className={cn(
      "mt-0.5 h-4 w-4 shrink-0 rounded-full bg-secondary p-1 text-secondary-foreground",
      className,
    )}
    aria-hidden="true"
  />
);

export default CheckIcon;
