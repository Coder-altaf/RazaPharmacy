import { LoaderCircle } from "lucide-react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullScreen?: boolean;
  overlay?: boolean;
}

const loaderSizes = {
  sm: "h-4 w-4",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

export default function Loader({
  size = "md",
  text = "Loading...",
  fullScreen = false,
  overlay = false,
}: LoaderProps) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3">
      <LoaderCircle
        className={`${loaderSizes[size]} animate-spin text-blue-600`}
      />

      {text && <p className="text-sm font-medium text-gray-500">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        {content}
      </div>
    );
  }

  if (overlay) {
    return (
      <div className="fixed inset-0 z-[90] flex items-center justify-center bg-white/70 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
}
