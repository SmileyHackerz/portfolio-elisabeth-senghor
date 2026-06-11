import { cn } from "@/src/lib/utils";

interface SocialIconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
}

export function SocialIcon({ name, className, ...props }: SocialIconProps) {
  const commonClasses = cn("w-6 h-6", className);

  switch (name.toLowerCase()) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={commonClasses} {...props}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={commonClasses} {...props}>
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
        </svg>
      );
    case "snapchat":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={commonClasses} {...props}>
          <path d="M11.956 2.65c1.47 0 2.825.6 3.824 1.583.99.972 1.56 2.296 1.56 3.738 0 .47-.074.922-.218 1.35-.145.43-.362.83-.646 1.187-.04.053-.058.12-.047.185.013.064.05.12.1.162.052.043.12.063.187.054a.27.27 0 0 0 .156-.073c.09-.076.19-.142.296-.2a1.765 1.765 0 0 1 1.734-.04c.486.257.778.756.778 1.31 0 .284-.087.56-.254.79-.168.232-.405.41-.682.518-.08.03-.13.106-.134.19-.004.086.037.168.108.214.285.18.608.275.938.275h.005c.618 0 1.206-.245 1.644-.683a.256.256 0 0 1 .436.192c-.015.654-.366 1.24-.925 1.54-.53.284-1.15.334-1.724.137l-1.026-.35c-.092-.03-.195-.015-.275.044-.08.06-.132.148-.14.246-.017.202-.084.397-.197.57-.113.174-.265.32-.445.426-.18.107-.384.17-.597.185-.214.015-.428-.02-.628-.103a.262.262 0 0 0-.256.033.266.266 0 0 0-.106.21v.006c0 1.1-.9 2.01-2.025 2.06H10.02c-1.114-.045-2.01-.944-2.01-2.03v-.025a.267.267 0 0 0-.106-.21a.262.262 0 0 0-.256-.033 1.95 1.95 0 0 1-1.67-.32 1.83 1.83 0 0 1-.643-.996.258.258 0 0 1 .184-.316l1.042-.315c.087-.027.153-.095.176-.183.023-.088.004-.183-.05-.255a2.532 2.532 0 0 1-.41-.74c-.08-.22-.12-.455-.12-.693 0-.608.276-1.173.743-1.52.443-.328.995-.453 1.525-.345.093.02.188-.008.256-.07.067-.063.1-.154.086-.246a4.2 4.2 0 0 0-.47-1.378 4.218 4.218 0 0 0-1.16-1.28c-.144-.1-.31-.157-.49-.157-.272 0-.53.11-.722.3a.258.258 0 0 1-.414-.23c.092-.93.593-1.78 1.38-2.332A4.57 4.57 0 0 1 9.382 3.19c1.077-.428 2.27-.552 3.414-.356.12-.023.238-.035.358-.035z"/>
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={commonClasses} {...props}>
          <path d="M4 4l11.733 16h4.267l-11.733 -16z"/>
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
        </svg>
      );
    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={commonClasses} {...props}>
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.25 2.653 7.886 6.447 9.27-.08-.79-.15-2.006.03-2.846.164-.766 1.056-4.478 1.056-4.478s-.27-.54-.27-1.338c0-1.25.726-2.186 1.63-2.186.768 0 1.14.576 1.14 1.266 0 .772-.492 1.928-.746 2.998-.212.896.448 1.626 1.332 1.626 1.597 0 2.825-1.684 2.825-4.113 0-2.15-1.545-3.655-3.754-3.655-2.557 0-4.062 1.918-4.062 3.903 0 .773.298 1.603.67 2.052.073.088.084.168.062.257-.068.277-.22 895-.25 1.02-.038.163-.127.2-.294.122-1.096-.51-1.782-2.115-1.782-3.415 0-2.776 2.016-5.323 5.816-5.323 3.056 0 5.433 2.178 5.433 5.087 0 3.037-1.914 5.48-4.57 5.48-.894 0-1.737-.466-2.025-1.018l-.55 2.096c-.2.76-1.127 2.274-1.677 3.042A10 10 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={commonClasses} {...props}>
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" x2="12" y1="8" y2="12"/>
          <line x1="12" x2="12.01" y1="16" y2="16"/>
        </svg>
      );
  }
}
