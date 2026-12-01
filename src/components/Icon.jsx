// Same icon set as the Figma Icon/* components: 24px grid, 1.9px stroke.
const PATHS = {
  plus: <path d="M12 5v14M5 12h14" strokeWidth="2.2" strokeLinecap="round" />,
  feed: <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1v-8.5Z" strokeWidth="1.9" strokeLinejoin="round" />,
  journey: <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Zm0 0v14m6-12v14" strokeWidth="1.9" strokeLinejoin="round" />,
  profile: (<><circle cx="12" cy="8.5" r="3.8" strokeWidth="1.9" /><path d="M4.5 20c.9-3.6 3.9-5.8 7.5-5.8s6.6 2.2 7.5 5.8" strokeWidth="1.9" strokeLinecap="round" /></>),
  flip: <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4.5v4h-4M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 19.5v-4h4" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
  back: <path d="m14.5 5.5-6 6.5 6 6.5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />,
  chevron: <path d="m9.5 5.5 6 6.5-6 6.5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />,
  close: <path d="M6 6l12 12M18 6 6 18" strokeWidth="2.2" strokeLinecap="round" />,
  group: (<><circle cx="9" cy="9" r="3.3" strokeWidth="1.9" /><circle cx="16.5" cy="10" r="2.6" strokeWidth="1.9" /><path d="M3 19.5c.6-3 3-4.8 6-4.8s5.4 1.8 6 4.8M15 14.8c3 0 5.2 1.6 5.8 4.7" strokeWidth="1.9" strokeLinecap="round" /></>),
  gallery: (<><rect x="4" y="4" width="16" height="16" rx="3.5" strokeWidth="1.9" /><circle cx="9" cy="9.5" r="1.6" strokeWidth="1.7" /><path d="m4.5 17 4.8-4.6 3.4 3.1 2.6-2.3 4.2 3.8" strokeWidth="1.9" strokeLinejoin="round" /></>),
  heart: <path d="M12 19.5s-7.5-4.4-7.5-9.7A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4c0 5.3-7.5 9.7-7.5 9.7Z" strokeWidth="1.9" strokeLinejoin="round" />,
  lock: (<><rect x="5" y="10.5" width="14" height="10" rx="2.5" strokeWidth="1.9" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" strokeWidth="1.9" /></>),
  recipe: (<><path d="M6 4h9.5L19 7.5V20H6V4Z" strokeWidth="1.9" strokeLinejoin="round" /><path d="M9 10h7M9 13.5h7M9 17h4" strokeWidth="1.9" strokeLinecap="round" /></>),
  spark: <path d="M12 3.5c.5 3.9 2.3 6 6.5 6.5-4.2.5-6 2.6-6.5 6.5-.5-3.9-2.3-6-6.5-6.5 4.2-.5 6-2.6 6.5-6.5Z" strokeWidth="1.8" strokeLinejoin="round" />,
  flame: <path d="M12 21c-3.9 0-7-2.8-7-6.6 0-2.7 1.6-4.7 3.4-6.5.4 1.6 1.3 2.7 2.4 3.1C10.6 7.6 12 4.9 14.3 3c.3 2.9 1.7 4.6 3 6.2 1 1.3 1.7 2.8 1.7 5.2 0 3.8-3.1 6.6-7 6.6Z" strokeWidth="1.9" strokeLinejoin="round" />,
  pencil: <path d="M5 19h4L19 9l-4-4L5 15v4Z" strokeWidth="1.9" strokeLinejoin="round" />,
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
