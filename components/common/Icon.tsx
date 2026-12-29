import React from 'react';

export type IconName =
  | 'apartment'
  | 'search'
  | 'notifications_none'
  | 'tune'
  | 'arrow_forward'
  | 'arrow_back'
  | 'chevron_left'
  | 'chevron_right'
  | 'favorite_border'
  | 'favorite'
  | 'place'
  | 'king_bed'
  | 'bathtub'
  | 'square_foot'
  | 'directions_car'
  | 'grid_view'
  | 'star'
  | 'chat'
  | 'call'
  | 'calendar_today'
  | 'mail_outline'
  | 'check_circle'
  | 'calculate'
  | 'home'
  | 'share'
  | 'open_in_new'
  | 'expand_more'
  | 'remove'
  | 'add'
  | 'pool'
  | 'fitness_center'
  | 'local_parking'
  | 'ac_unit'
  | 'wifi'
  | 'deck'
  | 'language'
  | 'check'
  | 'menu'
  | 'close';

interface IconProps {
  name: IconName | string;
  className?: string;
}

export function Icon({ name, className = '' }: IconProps) {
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
    case 'arrow_back':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
      );
    case 'chevron_left':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
        </svg>
      );
    case 'chevron_right':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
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
    case 'directions_car':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
        </svg>
      );
    case 'grid_view':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
        </svg>
      );
    case 'star':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    case 'chat':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
        </svg>
      );
    case 'call':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      );
    case 'calendar_today':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z" />
        </svg>
      );
    case 'mail_outline':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z" />
        </svg>
      );
    case 'check_circle':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      );
    case 'calculate':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5.97 4.06L14.09 6l1.41 1.41L16.91 6l1.06 1.06-1.41 1.41 1.41 1.41-1.06 1.06-1.41-1.4-1.41 1.41-1.06-1.06 1.41-1.41-1.41-1.42zm-6.78.66h5v1.5h-5v-1.5zM11.5 16h-2v2H8v-2H6v-1.5h2v-2h1.5v2h2V16zm6.5 1.25h-5v-1.5h5v1.5zm0-2.5h-5v-1.5h5v1.5z" />
        </svg>
      );
    case 'home':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      );
    case 'share':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
        </svg>
      );
    case 'open_in_new':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
        </svg>
      );
    case 'expand_more':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" />
        </svg>
      );
    case 'remove':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M19 13H5v-2h14v2z" />
        </svg>
      );
    case 'add':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
        </svg>
      );
    case 'pool':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M22 21c-1.11 0-1.73-.37-2.18-.64-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.46.27-1.07.64-2.18.64s-1.73-.37-2.18-.64c-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.46.27-1.08.64-2.19.64-1.11 0-1.73-.37-2.18-.64-.37-.23-.6-.36-1.15-.36s-.78.13-1.15.36c-.46.27-1.08.64-2.19.64v-2c.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64s1.73.37 2.18.64c.37.23.59.36 1.15.36.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64 1.11 0 1.73.37 2.18.64.37.22.6.36 1.15.36s.78-.13 1.15-.36c.45-.27 1.07-.64 2.18-.64s1.73.37 2.18.64c.37.23.59.36 1.15.36v2zm0-4.5c-1.11 0-1.73-.37-2.18-.64-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.45.27-1.07.64-2.18.64s-1.73-.37-2.18-.64c-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.45.27-1.07.64-2.18.64s-1.73-.37-2.18-.64c-.37-.22-.6-.36-1.15-.36s-.78.13-1.15.36c-.47.27-1.09.64-2.2.64v-2c.56 0 .78-.13 1.15-.36.45-.27 1.07-.64 2.18-.64s1.73.37 2.18.64c.37.22.6.36 1.15.36.56 0 .78-.13 1.15-.36.45-.27 1.07-.64 2.18-.64s1.73.37 2.18.64c.37.22.6.36 1.15.36s.78-.13 1.15-.36c.45-.27 1.07-.64 2.18-.64s1.73.37 2.18.64c.37.22.6.36 1.15.36v2zM8.67 12c.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64 1.11 0 1.73.37 2.18.64.37.22.6.36 1.15.36s.78-.13 1.15-.36c.12-.07.26-.15.41-.23L10.48 5C8.93 3.45 7.5 2.99 5 3v2.5c1.82-.01 2.89.39 4 1.5l1 1-3.25 3.25c.31.12.56.27.77.39.37.23.59.36 1.15.36z" />
        </svg>
      );
    case 'fitness_center':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M20.57 14.86 22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z" />
        </svg>
      );
    case 'local_parking':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M13 3H6v18h4v-6h3c3.31 0 6-2.69 6-6s-2.69-6-6-6zm.2 8H10V7h3.2c1.1 0 2 .9 2 2s-.9 2-2 2z" />
        </svg>
      );
    case 'ac_unit':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22v-2z" />
        </svg>
      );
    case 'wifi':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="m1 9 2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8 3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4 2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
        </svg>
      );
    case 'deck':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M22 9 12 2 2 9h9v13h2V9h9zM4.14 12l-1.96.37.82 4.37V22h2l.02-4H7v4h2v-6H4.9zm14.96 4H15v6h2v-4h1.98l.02 4h2v-5.26l.82-4.37-1.96-.37z" />
        </svg>
      );
    case 'language':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 0 1 5.08 16zm2.95-8H5.08a7.987 7.987 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" />
        </svg>
      );
    case 'check':
      return (
        <svg
          className={`inline-block shrink-0 fill-current ${className}`}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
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
      return null;
  }
}
