import React from 'react';

export type IconName =
  | 'apartment'
  | 'search'
  | 'notifications_none'
  | 'tune'
  | 'arrow_forward'
  | 'favorite_border'
  | 'favorite'
  | 'place'
  | 'king_bed'
  | 'bathtub'
  | 'square_foot'
  | 'menu'
  | 'close';

interface IconProps {
  name: IconName | string;
  className?: string;
}

export function Icon({ name, className = '' }: IconProps) {
  // Support both Material Icons font and inline SVG fallback for reliability
  switch (name) {
    case 'apartment':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm4 4H9v-2h2v2zm0-4H9V9h2v2zm0-4H9V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z" />
        </svg>
      );
    case 'search':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
        </svg>
      );
    case 'notifications_none':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
        </svg>
      );
    case 'tune':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" />
        </svg>
      );
    case 'arrow_forward':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
        </svg>
      );
    case 'favorite_border':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
        </svg>
      );
    case 'favorite':
      return (
        <svg
          className={`inline-block shrink-0 fill-current text-red-500 ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case 'place':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      );
    case 'king_bed':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20 10V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3c-1.1 0-2 .9-2 2v5h1.33L4 19h1l.67-2h12.67l.66 2h1l.67-2H22v-5c0-1.1-.9-2-2-2zm-9 0H6V7h5v3zm7 0h-5V7h5v3z" />
        </svg>
      );
    case 'bathtub':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20 13V4.83C20 3.27 18.73 2 17.17 2c-.75 0-1.47.3-2 .83l-1.25 1.25c-.16-.05-.33-.08-.51-.08-.83 0-1.5.67-1.5 1.5V7h-4V5.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v7.54C3.83 13.56 3 14.67 3 16v3c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-3c0-1.33-.83-2.44-2-2.96zM18 18H5v-2c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v2z" />
        </svg>
      );
    case 'square_foot':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M17.66 17.66l-1.06 1.06-2.12-2.12 1.06-1.06 2.12 2.12zm-3.18-3.18l-1.06 1.06-2.12-2.12 1.06-1.06 2.12 2.12zm-3.18-3.18l-1.06 1.06-2.12-2.12 1.06-1.06 2.12 2.12zm-3.18-3.18l-1.06 1.06-2.12-2.12 1.06-1.06 2.12 2.12zM21.9 3.16a1 1 0 0 0-1.41 0L3.16 20.49a1 1 0 0 0 0 1.41 1 1 0 0 0 1.41 0L21.9 4.57a1 1 0 0 0 0-1.41z" />
        </svg>
      );
    case 'menu':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
        </svg>
      );
    case 'close':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
        </svg>
      );
    default:
      return <span className={`material-icons ${className}`}>{name}</span>;
  }
}
