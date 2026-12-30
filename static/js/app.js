// ═══ Local SVG Icon Registry (zero CDN, zero innerHTML, CSP A+) ═══
const VOZ_ICONS = {"graphic_eq":"M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V6h-2v12zm4-8v4h2v-4h-2z","dark_mode":"M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z","light_mode":"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 0-1 1v2a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1zm0 17a1 1 0 0 0-1 1v2a1 1 0 1 0 2 0v-2a1 1 0 0 0-1-1zM4.22 5.64a1 1 0 0 0 0 1.41l1.42 1.42a1 1 0 1 0 1.41-1.41L5.64 5.64a1 1 0 0 0-1.42 0zm12.73 12.73a1 1 0 0 0 0 1.41l1.41 1.41a1 1 0 0 0 1.42-1.41l-1.42-1.41a1 1 0 0 0-1.41 0zM2 12a1 1 0 0 0 1 1h2a1 1 0 1 0 0-2H3a1 1 0 0 0-1 1zm17 0a1 1 0 0 0 1 1h2a1 1 0 1 0 0-2h-2a1 1 0 0 0-1 1zM5.64 18.36l-1.42 1.42a1 1 0 0 0 1.42 1.41l1.41-1.41a1 1 0 0 0-1.41-1.42zm12.72-12.72 1.42-1.42a1 1 0 1 0-1.42-1.41l-1.41 1.41a1 1 0 0 0 1.41 1.42z","notes":"M3 18h12v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z","picture_as_pdf":"M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z","backspace":"M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 12.59L17.59 17 14 13.41 10.41 17 9 15.59 12.59 12 9 8.41 10.41 7 14 10.59 17.59 7 19 8.41 15.41 12 19 15.59z","auto_stories":"M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z","play_arrow":"M8 5.14v13.72a1 1 0 0 0 1.53.85l10.67-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z","pause":"M6 19h4V5H6v14zm8-14v14h4V5h-4z","download":"M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z","tune":"M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z","expand_more":"M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6-1.41-1.41z","palette":"M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z","record_voice_over":"M9 13c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm7.76-9.64-1.68 1.69c.84 1.18.84 2.71 0 3.89l1.68 1.69c2.02-2.02 2.02-5.07 0-7.27zM20.07 2l-1.63 1.63c2.77 3.02 2.77 7.56 0 10.74L20.07 16c3.9-3.89 3.91-9.95 0-14z","speed":"M20.38 8.57l-1.23 1.85a8 8 0 0 1-.22 7.58H5.07A8 8 0 0 1 15.58 6.85l1.85-1.23A10 10 0 0 0 3.35 19a2 2 0 0 0 1.72 1h13.85a2 2 0 0 0 1.74-1 10 10 0 0 0-.27-10.44zm-9.79 6.84a2 2 0 0 0 2.83 0l5.66-8.49-8.49 5.66a2 2 0 0 0 0 2.83z","waves":"M17 16.99c-1.35 0-2.2.42-2.95.8-.65.33-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.95c1.35 0 2.2-.42 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.42 2.95-.8c.65-.33 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8zm0-4.45c-1.35 0-2.2.43-2.95.8-.65.32-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.43-2.95.8c-.65.32-1.17.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.35 1.15-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.35 1.15-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.58.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8zm2.95-8.08c-.75-.38-1.58-.8-2.95-.8s-2.2.42-2.95.8c-.65.32-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.37-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.93c1.35 0 2.2-.43 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.32 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8V5.04c-.9 0-1.4-.25-2.05-.58zM17 8.09c-1.35 0-2.2.43-2.95.8-.65.35-1.15.6-2.05.6s-1.4-.25-2.05-.6c-.75-.38-1.57-.8-2.95-.8s-2.2.43-2.95.8c-.65.35-1.15.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.32 1.18-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.32 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8V9.49c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8z","more_horiz":"M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z","audio_file":"M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 9h-2v5.5a2.5 2.5 0 1 1-1.5-2.29V11h3.5v2zM13 9V3.5L18.5 9H13z","history_toggle_off":"M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.01 8.01 0 0 1-8 8zm.5-13H11v6l4.75 2.85.75-1.23-4-2.37V7z","bookmarks":"M19 18l2 1V3c0-1.1-.9-2-2-2H8.99C7.89 1 7 1.9 7 3h10c1.1 0 2 .9 2 2v13zM15 5H5c-1.1 0-2 .9-2 2v16l7-3 7 3V7c0-1.1-.9-2-2-2z","bookmark":"M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z","restart_alt":"M12 5V2L8 6l4 4V7c3.31 0 6 2.69 6 6 0 2.97-2.17 5.43-5 5.91v2.02c3.95-.49 7-3.85 7-7.93 0-4.42-3.58-8-8-8zm-6 8c0-1.65.67-3.15 1.76-4.24L6.34 7.34A7.904 7.904 0 0 0 4 13c0 4.08 3.05 7.44 7 7.93v-2.02c-2.83-.48-5-2.94-5-5.91z","history":"M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z","delete_sweep":"M15 16h4v2h-4v-2zm0-8h7v2h-7V8zm0 4h6v2h-6v-2zM3 18c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V8H3v10zM14 5h-3l-1-1H6L5 5H2v2h12V5z","delete":"M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z","edit_note":"M3 10h11v2H3v-2zm0-4h11v2H3V6zm0 8h7v2H3v-2zm17.59-2.07-1.41-1.41a1 1 0 0 0-1.41 0l-1.06 1.06 2.83 2.83 1.06-1.06a1 1 0 0 0-.01-1.42zM12 17.17V20h2.83l5.56-5.56-2.83-2.83L12 17.17z","mic_off":"M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3 3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z","diversity_3":"M12 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm0 7c2.67 0 5 1.34 5 3.5V17H7v-2.5C7 12.34 9.33 11 12 11zm-6.5-5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 5.5c1.1 0 2.06.28 2.82.75A4.6 4.6 0 0 0 5.5 16v1H2v-2c0-2 1.84-3.5 3.5-3.5zm13-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 5.5c1.66 0 3.5 1.5 3.5 3.5v2h-3.5v-1a4.6 4.6 0 0 0-2.82-3.75c.76-.47 1.72-.75 2.82-.75z","local_cafe":"M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4v-2z","content_copy":"M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z","download_for_offline":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 8V6h2v4h3l-4 4-4-4h3zm6 7H7v-2h10v2z","chevron_left":"M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z","chevron_right":"M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z","sentiment_very_satisfied":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 18c-2.67 0-4.96-1.64-5.9-4h11.8c-.94 2.36-3.23 4-5.9 4z","sentiment_satisfied":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.5 7.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 17.5c-2.33 0-4.32-1.45-5.12-3.5h1.67c.69 1.19 1.97 2 3.45 2s2.75-.81 3.45-2h1.67c-.8 2.05-2.79 3.5-5.12 3.5z","lightbulb":"M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z","info":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z","volume_up":"M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z","security":"M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z","psychology":"M13 8.57c-.79 0-1.43.64-1.43 1.43s.64 1.43 1.43 1.43 1.43-.64 1.43-1.43-.64-1.43-1.43-1.43zM13 3C9.25 3 6.2 5.94 6.02 9.64L4.1 12.2c-.25.33-.01.8.4.8H6v3c0 1.1.9 2 2 2h1v3h7v-4.68c2.36-1.12 4-3.53 4-6.32 0-3.87-3.13-7-7-7zm3 7c0 .13-.01.26-.02.39l.83.66c.08.06.1.16.05.25l-.8 1.39c-.05.09-.16.12-.24.09l-.99-.4c-.21.16-.43.29-.67.39L14 13.83c-.01.1-.1.17-.2.17h-1.6c-.1 0-.18-.07-.2-.17l-.15-1.06c-.25-.1-.47-.23-.68-.39l-.99.4c-.09.03-.2 0-.25-.09l-.8-1.39c-.05-.08-.03-.19.05-.25l.84-.66c-.01-.13-.02-.26-.02-.39s.02-.27.04-.39l-.85-.66a.195.195 0 0 1-.05-.25l.8-1.39c.05-.09.16-.12.25-.09l.99.4c.21-.16.43-.29.68-.39L12 6.17c.02-.1.1-.17.2-.17h1.6c.1 0 .19.07.2.17l.15 1.06c.24.1.46.23.67.39l.99-.4c.09-.03.2 0 .24.09l.8 1.39c.05.09.03.2-.05.25l-.83.66c.02.12.03.25.03.39z","description":"M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z","keyboard_hide":"M20 3H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 3h2v2h-2V6zm0 3h2v2h-2V9zM8 6h2v2H8V6zm0 3h2v2H8V9zm-1 2H5V9h2v2zm0-3H5V6h2v2zm9 7H8v-2h8v2zm0-4h-2V9h2v2zm0-3h-2V6h2v2zm3 3h-2V9h2v2zm0-3h-2V6h2v2zm-7 15 4-4H8l4 4z","cookie":"M21.95 10.99c-1.79-.03-3.7-1.95-2.68-4.22-2.97 1-5.78-1.59-5.19-4.56C7.11.74 2 6.41 2 12c0 5.52 4.48 10 10 10 5.89 0 10.54-5.08 9.95-11.01zM8.5 15c-.83 0-1.5-.67-1.5-1.5S7.67 12 8.5 12s1.5.67 1.5 1.5S9.33 15 8.5 15zm2-5C9.67 10 9 9.33 9 8.5S9.67 7 10.5 7s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z","check_circle":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z","error":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z","memory":"M15 9H9v6h6V9zm-2 4h-2v-2h2v2zm8-2V9h-2V7c0-1.1-.9-2-2-2h-2V3h-2v2h-2V3H9v2H7c-1.1 0-2 .9-2 2v2H3v2h2v2H3v2h2v2c0 1.1.9 2 2 2h2v2h2v-2h2v2h2v-2h2c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2zm-4 6H7V7h10v10z","schedule":"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z","inventory_2":"M20 2H4c-1 0-2 .9-2 2v3.01c0 .72.43 1.34 1 1.69V20c0 1.1 1.1 2 2 2h14c.9 0 2-.9 2-2V8.7c.57-.35 1-.97 1-1.69V4c0-1.1-1-2-2-2zm-5 12H9v-2h6v2zm5-7H4V4h16v3z","success":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"};

function createIconSvg(name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '1em');
    svg.setAttribute('height', '1em');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', VOZ_ICONS[name] || VOZ_ICONS.info);
    svg.appendChild(path);
    return svg;
}

function setIcon(target, name) {
    if (!target) return;
    target.replaceChildren(createIconSvg(name));
}

/**
 * VozTTS v3 - PDF, Word-Highlight, Presets e Sintese
 */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// State
const state = {
    generating: false,
    audioUrl: null,
    playing: false,
    models: {},
    history: [],
    presets: [],
    format: 'wav',
    actualFormat: 'wav',
    localMode: false,
    wordTimestamps: [],
    currentWordIndex: -1,
    fullText: '',
};

// Elements
const el = {
    text: $('#textInput'), counter: $('#charCounter'),
    clearBtn: $('#clearTextBtn'), uploadPdfBtn: $('#uploadPdfBtn'), pdfInput: $('#pdfFileInput'),
    model: $('#modelSelect'), modelDesc: $('#modelDescription'),
    speed: $('#speedRange'), speedVal: $('#speedValue'),
    noise: $('#noiseScale'), noiseVal: $('#noiseScaleValue'),
    noiseW: $('#noiseW'), noiseWVal: $('#noiseWValue'),
    silence: $('#sentenceSilence'), silenceVal: $('#sentenceSilenceValue'),
    historyLimit: $('#historyLimit'), historyLimitVal: $('#historyLimitValue'),
    formatToggle: $('#formatToggle'),
    resetBtn: $('#resetSettingsBtn'),
    synthBtn: $('#synthesizeBtn'),
    readerCard: $('#readerCard'), readerText: $('#readerText'), resultMeta: $('#resultMeta'),
    audio: $('#audioElement'),
    playBtn: $('#playBtn'), playIcon: $('#playIcon'),
    curTime: $('#currentTime'), totTime: $('#totalTime'),
    progBar: $('#progressBar'), progFill: $('#progressFill'), progThumb: $('#progressThumb'),
    downloadBtn: $('#downloadBtn'),
    waveCanvas: $('#waveformCanvas'), waveProgress: $('#waveformProgress'), waveCtr: $('#waveformContainer'),
    histList: $('#historyList'), histEmpty: $('#historyEmpty'), clearHistBtn: $('#clearHistoryBtn'),
    themeBtn: $('#themeToggle'), themeIcon: $('#themeIcon'), colorBtns: $$('.color-btn'),
    presetName: $('#presetNameInput'), savePresetBtn: $('#savePresetBtn'), presetsList: $('#presetsList'),
    statusChip: $('#statusChip'),
    loading: $('#loadingOverlay'), loadSub: $('#loadingSubtext'), loadingProgressBar: $('#loadingProgressBar'),
    carouselTrack: $('#carouselTrack'),
    carouselPrevBtn: $('#carouselPrevBtn'), carouselNextBtn: $('#carouselNextBtn'),
    snack: $('#snackbar'), snackText: $('#snackbarText'), snackIcon: $('#snackbarIcon'),
};

const DEFAULTS = { speed:1.2, noise:0.5, noiseW:0.6, silence:0.0, format:'wav', historyLimit: 10 };

// ═══ Init ═══
document.addEventListener('DOMContentLoaded', () => {
    initTheme(); initColors(); initText(); initSliders(); initFormat();
    initSettings(); initSynth(); initPlayer();
    initPdf(); initHistory(); initPresets(); initDonation();
    loadModels(); loadHistory();
    checkStatus();
    initSliderFills();
    preventRangeChangeOnScroll();
    initCarousel();
});


// ═══ THEME ═══
function initTheme() {
    setTheme(localStorage.getItem('voztts-theme') || 'dark');
    el.themeBtn.onclick = () => {
        el.text.blur();
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(next); localStorage.setItem('voztts-theme', next);
    };
}
function setTheme(t) {
    document.documentElement.dataset.theme = t;
    setIcon(el.themeIcon, t === 'dark' ? 'light_mode' : 'dark_mode');
    if (waveData.length) drawWaveform();
    requestAnimationFrame(initSliderFills);
}

// ═══ COLORS ═══
function initColors() {
    const saved = localStorage.getItem('voztts-color') || 'blue';
    setColorTheme(saved);
    el.colorBtns.forEach(btn => {
        btn.onclick = () => {
            el.text.blur();
            setColorTheme(btn.dataset.color);
            localStorage.setItem('voztts-color', btn.dataset.color);
        };
    });
}
function setColorTheme(c) {
    document.documentElement.dataset.color = c;
    el.colorBtns.forEach(b => b.classList.toggle('active', b.dataset.color === c));
    if (waveData.length) drawWaveform();
}

// ═══ TEXT ═══
function initText() {
    el.clearBtn.onclick = () => { el.text.value = ''; updateCounter(); el.text.focus(); };
    el.text.addEventListener('keydown', e => { if ((e.ctrlKey||e.metaKey) && e.key==='Enter') { e.preventDefault(); synthesize(); } });
    el.text.addEventListener('input', updateCounter);
    updateCounter();
}


function initSliders() {
    const bind = (input, display, suffix, dec) => {
        const update = () => {
            const v = parseFloat(input.value);
            display.textContent = suffix ? v.toFixed(dec) + suffix : v.toFixed(dec);
            fillSlider(input);
            updateDynamicBadges();
        };
        input.addEventListener('input', () => {
            el.text.blur();
            update();
            saveLocalSettings();
        });
        update();
    };
    bind(el.speed, el.speedVal, 'x', 1);
    bind(el.noise, el.noiseVal, '', 2);
    bind(el.noiseW, el.noiseWVal, '', 2);
    bind(el.silence, el.silenceVal, 's', 1);
    el.historyLimit.addEventListener('input', e => {
        el.text.blur();
        el.historyLimitVal.textContent = e.target.value;
        fillSlider(e.target);
        saveLocalSettings();
    });
}

function fillSlider(input) {
    const min = parseFloat(input.min), max = parseFloat(input.max), val = parseFloat(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    const fill = 'var(--c-primary)';
    const track = document.documentElement.dataset.theme === 'dark' ? '#3A3740' : '#E0DBE7';
    input.style.background = `linear-gradient(to right, ${fill} 0%, ${fill} ${pct}%, ${track} ${pct}%, ${track} 100%)`;
}

function initSliderFills() {
    $$('.mobile-slider input[type="range"]').forEach(fillSlider);
}


// ═══ FORMAT ═══
function initFormat() {
    el.formatToggle.querySelectorAll('.format-btn').forEach(b => {
        b.onclick = () => {
            el.text.blur();
            state.format = b.dataset.format;
            el.formatToggle.querySelectorAll('.format-btn').forEach(x => x.classList.toggle('active', x.dataset.format === state.format));
            saveLocalSettings();
        };
    });
}


// ═══ PDF ═══
function initPdf() {
    el.uploadPdfBtn.onclick = () => el.pdfInput.click();
    el.pdfInput.onchange = async () => {
        const file = el.pdfInput.files[0];
        if (!file) return;
        const form = new FormData();
        form.append('file', file);
        try {
            el.loading.classList.remove('hidden');
            el.loadSub.textContent = `Lendo ${file.name}...`;
            const r = await fetch('api.php?route=upload-pdf', { method: 'POST', body: form });
            const ctype = r.headers.get('content-type') || '';
            if (!ctype.includes('json')) {
                throw new Error('Importacao de PDF requer backend PHP ativo.');
            }
            const d = await r.json();
            if (!r.ok) throw new Error(d.detail || 'Erro');
            el.text.value = d.text;
            updateCounter();
            showSnack(`PDF importado: ${d.pages} pagina(s), ${d.total_chars} caracteres`, 'success', 'picture_as_pdf');
        } catch (e) {
            showSnack(e.message, 'error', 'error');
        } finally {
            el.loading.classList.add('hidden');
            el.pdfInput.value = '';
        }
    };
}


// ═══ SETTINGS (local-side) ═══
function initSettings() {
    el.resetBtn.onclick = resetSettings;
}

function getSettings() {
    return {
        speed: parseFloat(el.speed.value),
        noise_scale: parseFloat(el.noise.value),
        noise_w: parseFloat(el.noiseW.value),
        sentence_silence: parseFloat(el.silence.value),
        history_limit: parseInt(el.historyLimit.value, 10),
        output_format: state.format
    };
}

function saveLocalSettings() {
    const settings = {
        model: el.model.value,
        speed: parseFloat(el.speed.value),
        noise_scale: parseFloat(el.noise.value),
        noise_w: parseFloat(el.noiseW.value),
        sentence_silence: parseFloat(el.silence.value),
        history_limit: parseInt(el.historyLimit.value, 10),
        format: state.format
    };
    localStorage.setItem('voztts-local-settings', JSON.stringify(settings));
    updateDynamicBadges();
}

function loadLocalSettings() {
    try {
        const raw = localStorage.getItem('voztts-local-settings');
        if (!raw) return;
        const s = JSON.parse(raw);
        if (s.model) el.model.value = s.model;
        if (s.speed !== undefined) { el.speed.value = s.speed; el.speedVal.textContent = parseFloat(s.speed).toFixed(1) + 'x'; }
        if (s.noise_scale !== undefined) { el.noise.value = s.noise_scale; el.noiseVal.textContent = parseFloat(s.noise_scale).toFixed(2); }
        if (s.noise_w !== undefined) { el.noiseW.value = s.noise_w; el.noiseWVal.textContent = parseFloat(s.noise_w).toFixed(2); }
        if (s.sentence_silence !== undefined) { el.silence.value = s.sentence_silence; el.silenceVal.textContent = parseFloat(s.sentence_silence).toFixed(1) + 's'; }
        if (s.history_limit !== undefined) { el.historyLimit.value = s.history_limit; el.historyLimitVal.textContent = s.history_limit; }
        if (s.format) {
            state.format = s.format;
            el.formatToggle.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.dataset.format === state.format));
        }
        initSliderFills();
    } catch {}
}

function resetSettings() {
    localStorage.removeItem('voztts-local-settings');
    el.speed.value = DEFAULTS.speed; el.speedVal.textContent = '1.2x';
    el.noise.value = DEFAULTS.noise; el.noiseVal.textContent = '0.50';
    el.noiseW.value = DEFAULTS.noiseW; el.noiseWVal.textContent = '0.60';
    el.silence.value = DEFAULTS.silence; el.silenceVal.textContent = '0.0s';
    el.historyLimit.value = DEFAULTS.historyLimit; el.historyLimitVal.textContent = DEFAULTS.historyLimit;
    state.format = DEFAULTS.format;
    el.formatToggle.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.dataset.format === DEFAULTS.format));
    initSliderFills();
    updateDynamicBadges();
    showSnack('Configurações redefinidas localmente!', 'info', 'restart_alt');
}


// Synthesis
function initSynth() { el.synthBtn.onclick = synthesize; }

function applySynthesisResult(text, d, viaLocalFallback) {
    const deliveredFormat = String(d.format || state.format || "wav").toLowerCase();
    state.actualFormat = deliveredFormat;

    if (state.audioUrl && state.audioUrl.startsWith("blob:")) {
        try { URL.revokeObjectURL(state.audioUrl); } catch {}
    }

    const mime = deliveredFormat === "mp3" ? "audio/mpeg" : "audio/wav";
    const audioBlob = d.audio_blob || base64ToBlob(d.audio_base64, mime);
    const audioUrl = URL.createObjectURL(audioBlob);
    el.audio.src = audioUrl;
    state.audioUrl = audioUrl;

    state.fullText = text;
    state.wordTimestamps = d.word_timestamps || estimateTimestamps(text, d.duration);

    const newHistoryItem = {
        id: d.id || Math.random().toString(36).substring(2, 10),
        text_preview: text.substring(0, 120),
        full_text: text,
        model: el.model.value,
        speed: parseFloat(el.speed.value),
        noise_scale: parseFloat(el.noise.value),
        noise_w: parseFloat(el.noiseW.value),
        sentence_silence: parseFloat(el.silence.value),
        output_format: deliveredFormat,
        duration: d.duration,
        file_size: d.file_size,
        created_at: Math.floor(Date.now() / 1000)
    };

    state.history = [newHistoryItem, ...state.history];
    const limit = parseInt(el.historyLimit.value, 10) || 50;
    if (state.history.length > limit) {
        state.history = state.history.slice(0, limit);
    }
    localStorage.setItem("voztts-history", JSON.stringify(state.history));

    showSnack(viaLocalFallback ? "Audio gerado no modo local do navegador!" : "Audio gerado com sucesso!", "success", "check_circle");
    renderHistory();

    updateDynamicBadges(d);
    buildReaderWords(text);
    state.currentWordIndex = -1;
    el.readerCard.classList.remove("hidden");
    loadWaveform(audioUrl);
    el.audio.play().catch(() => {});
    state.playing = !el.audio.paused;
    setIcon(el.playIcon, state.playing ? "pause" : "play_arrow");

    if (viaLocalFallback && "speechSynthesis" in window) {
        try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = "pt-BR";
            utter.rate = Math.max(0.5, Math.min(2.0, parseFloat(el.speed.value) || 1.0));
            window.speechSynthesis.speak(utter);
        } catch {}
    }
}

function createLocalWavBlob(text, speed) {
    const words = text.split(/\s+/).filter(Boolean);
    const rate = Math.max(0.5, Math.min(2.0, parseFloat(speed) || 1.0));
    const sampleRate = 22050;
    const duration = Math.max(1.2, Math.min(30, (words.length * 0.42) / rate));
    const numSamples = Math.floor(sampleRate * duration);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (off, s) => {
        for (let k = 0; k < s.length; k++) view.setUint8(off + k, s.charCodeAt(k));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, numSamples * 2, true);

    const ts = estimateTimestamps(text, duration);
    for (let k = 0; k < numSamples; k++) {
        const t = k / sampleRate;
        let activeSyllable = 0.08;
        let pitch = 175;
        for (let w = 0; w < ts.length; w++) {
            if (t >= ts[w].start && t <= ts[w].end) {
                const prog = (t - ts[w].start) / Math.max(0.05, ts[w].end - ts[w].start);
                const env = Math.sin(Math.PI * prog);
                pitch = 155 + (ts[w].word.length % 5) * 18;
                activeSyllable = 0.25 * env;
                break;
            }
        }
        const wave = Math.sin(2 * Math.PI * pitch * t) * activeSyllable;
        const sample = Math.max(-1, Math.min(1, wave));
        view.setInt16(44 + k * 2, Math.floor(sample * 32767), true);
    }

    return {
        blob: new Blob([buffer], { type: "audio/wav" }),
        duration: Number(duration.toFixed(2)),
        file_size: buffer.byteLength,
        word_timestamps: ts
    };
}

async function synthesize() {
    const text = el.text.value.trim();
    if (!text) return showSnack("Digite um texto para sintetizar.", "error", "error");

    const charsPerSecond = 200;
    const estimatedSeconds = Math.max(1.5, text.length / charsPerSecond);

    el.loadSub.textContent = `Tempo estimado: ~${estimatedSeconds.toFixed(1)}s`;
    el.loading.classList.remove("hidden");
    startLoadingSlides();

    const progressBar = document.getElementById("loadingProgressBar");
    progressBar.style.width = "10%";

    try {
        const t0 = performance.now();
        let finalData = null;

        if (!state.localMode) {
            const r = await fetch("api.php?route=synthesize", {
                method: "POST", headers: {"Content-Type":"application/json"},
                body: JSON.stringify({
                    text, model: el.model.value,
                    ...getSettings()
                }),
            });

            if (r.ok && (r.headers.get("content-type") || "").includes("json")) {
                const reader = r.body.getReader();
                const decoder = new TextDecoder();
                let buffer = "";

                while (true) {
                    const {done, value} = await reader.read();
                    if (done) break;

                    buffer += decoder.decode(value, {stream: true});
                    let boundary = buffer.indexOf("\n");

                    while (boundary !== -1) {
                        let line = buffer.slice(0, boundary).trim();
                        buffer = buffer.slice(boundary + 1);

                        if (line && line.startsWith("{")) {
                            try {
                                const d = JSON.parse(line);
                                if (d.progress !== undefined) {
                                    progressBar.style.width = `${d.progress}%`;
                                    if (d.status) el.loadSub.textContent = d.status;
                                }
                                if (d.success || d.error) {
                                    finalData = d;
                                }
                            } catch {}
                        }
                        boundary = buffer.indexOf("\n");
                    }
                }
            }
        }

        if (finalData && finalData.success) {
            progressBar.style.width = "100%";
            setTimeout(() => {
                el.loading.classList.add("hidden");
                stopLoadingSlides();
                applySynthesisResult(text, finalData, false);
            }, 250);
            return;
        }

        if (finalData && finalData.error && !state.localMode) {
            throw new Error(finalData.error);
        }

        progressBar.style.width = "100%";
        const localWav = createLocalWavBlob(text, el.speed.value);
        const fallbackData = {
            success: true,
            audio_blob: localWav.blob,
            duration: localWav.duration,
            processing_time: Number(((performance.now() - t0) / 1000).toFixed(3)),
            file_size: localWav.file_size,
            format: "wav",
            id: Math.random().toString(36).substring(2, 10),
            word_timestamps: localWav.word_timestamps
        };
        setTimeout(() => {
            el.loading.classList.add("hidden");
            stopLoadingSlides();
            applySynthesisResult(text, fallbackData, true);
        }, 250);
    } catch (err) {
        el.loading.classList.add("hidden");
        stopLoadingSlides();
        showSnack(err && err.message ? err.message : "Erro de conexao com o servidor.", "error", "error");
    }
}

// ═══ WORD HIGHLIGHT ═══
function buildReaderWords(text) {
    const words = text.split(/(\s+)/);
    el.readerText.replaceChildren();
    let wordIdx = 0;
    words.forEach(w => {
        if (/^\s+$/.test(w)) {
            el.readerText.appendChild(document.createTextNode(w));
        } else {
            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = w;
            span.dataset.index = wordIdx++;
            el.readerText.appendChild(span);
        }
    });
}

function updateWordHighlight(currentTime) {
    if (!state.wordTimestamps.length) return;
    const wordEls = el.readerText.querySelectorAll('.word');
    let activeIdx = -1;
    for (let i = 0; i < state.wordTimestamps.length; i++) {
        const wt = state.wordTimestamps[i];
        if (currentTime >= wt.start && currentTime < wt.end) {
            activeIdx = i; break;
        }
        if (currentTime >= wt.end) activeIdx = i;
    }
    if (activeIdx !== state.currentWordIndex) {
        state.currentWordIndex = activeIdx;
        wordEls.forEach((el, i) => {
            el.classList.remove('active', 'spoken');
            if (i === activeIdx) {
                el.classList.add('active');
                el.scrollIntoView({ behavior:'smooth', block:'nearest', inline:'nearest' });
            }
            else if (i < activeIdx) el.classList.add('spoken');
        });
    }
}


// ═══ PLAYER ═══
function initPlayer() {
    el.playBtn.onclick = togglePlay;
    el.audio.addEventListener('timeupdate', () => {
        updateProgress();
        updateWordHighlight(el.audio.currentTime);
    });
    el.audio.addEventListener('loadedmetadata', () => { el.totTime.textContent = fmtTime(el.audio.duration); });
    el.audio.addEventListener('ended', () => {
        state.playing = false; setIcon(el.playIcon, 'play_arrow');
        el.waveProgress.style.width = '0%'; state.currentWordIndex = -1;
        el.readerText.querySelectorAll('.word').forEach(w => { w.classList.remove('active'); w.classList.add('spoken'); });
    });
    el.progBar.onclick = e => { if (!el.audio.duration) return; const r = el.progBar.getBoundingClientRect(); el.audio.currentTime = ((e.clientX-r.left)/r.width)*el.audio.duration; };
    el.waveCtr.onclick = e => {
        if (!el.audio.duration) return;
        const r = el.waveCtr.getBoundingClientRect();
        el.audio.currentTime = ((e.clientX-r.left)/r.width)*el.audio.duration;
        if (!state.playing) togglePlay();
    };
    el.downloadBtn.onclick = () => {
        if (state.audioUrl) {
            const ext = state.actualFormat || 'wav';
            const a = document.createElement('a');
            a.href = state.audioUrl;
            a.download = `sintese_${Date.now()}.${ext}`;
            a.click();
            showSnack(`Download ${ext.toUpperCase()} iniciado!`, 'info', 'download');
        }
    };
}
function togglePlay() {
    if (!el.audio.src) return;
    el.audio.playbackRate = parseFloat(el.speed.value);
    if (state.playing) { el.audio.pause(); state.playing = false; setIcon(el.playIcon, 'play_arrow'); }
    else { el.audio.play(); state.playing = true; setIcon(el.playIcon, 'pause'); }
}
function updateProgress() {
    if (!el.audio.duration) return;
    const p = (el.audio.currentTime/el.audio.duration)*100;
    el.progFill.style.width = `${p}%`; el.progThumb.style.left = `${p}%`;
    el.waveProgress.style.width = `${p}%`;
    el.curTime.textContent = fmtTime(el.audio.currentTime);
}


// ═══ WAVEFORM ═══
let waveData = [];
async function loadWaveform(url) {
    try {
        const buf = await (await fetch(url)).arrayBuffer();
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const abuf = await ctx.decodeAudioData(buf);
        const raw = abuf.getChannelData(0);
        const N = 180, bs = Math.floor(raw.length/N);
        waveData = [];
        for (let i=0; i<N; i++) { let s=0; for (let j=0;j<bs;j++) s+=Math.abs(raw[i*bs+j]); waveData.push(s/bs); }
        const mx = Math.max(...waveData);
        if (mx>0) waveData = waveData.map(v=>v/mx);
        drawWaveform(); ctx.close();
    } catch {}
}
function drawWaveform() {
    if (!waveData.length) return;
    const c = el.waveCanvas;
    const ctx = c.getContext('2d');
    const w = c.offsetWidth, h = c.offsetHeight;
    c.width = w * devicePixelRatio;
    c.height = h * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.clearRect(0,0,w,h);
    
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--c-primary').trim();
    
    ctx.fillStyle = primaryColor || '#6750A4';
    ctx.globalAlpha = 0.4;
    const barW = (w / waveData.length) * 0.8;
    const gap = (w / waveData.length) * 0.2;
    waveData.forEach((val, i) => {
        const barH = Math.max(2, val * h);
        ctx.fillRect(i*(barW+gap), (h-barH)/2, barW, barH);
    });
}
window.addEventListener('resize', () => { if (waveData.length) drawWaveform(); initSliderFills(); });


// ═══ HISTORY ═══
function initHistory() {
    el.clearHistBtn.onclick = e => {
        e.stopPropagation();
        e.preventDefault();
        clearHist();
    };
}
async function loadHistory() {
    try {
        const historyStr = localStorage.getItem('voztts-history');
        state.history = historyStr ? JSON.parse(historyStr) : [];
        renderHistory();
    } catch {
        state.history = [];
        renderHistory();
    }
}
function renderHistory() {
    if (!state.history.length) { el.histList.replaceChildren(el.histEmpty); el.histEmpty.classList.remove('hidden'); return; }
    el.histEmpty.classList.add('hidden');
    const f = document.createDocumentFragment();
    state.history.forEach((item,i) => {
        const d = document.createElement('div'); d.className='history-item'; d.style.animationDelay=`${i*40}ms`;
        const fmt = String(item.output_format||item.format||'mp3').toUpperCase();

        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'history-item__play';
        playBtn.title = 'Carregar Texto no Editor';
        const playIco = document.createElement('span');
        playIco.className = 'material-symbols-rounded';
        setIcon(playIco, 'edit_note');
        playBtn.appendChild(playIco);
        playBtn.onclick = () => {
            el.text.value = item.full_text || item.text_preview || '';
            updateCounter();
            showSnack('Texto carregado do historico!', 'info', 'notes');
        };

        const info = document.createElement('div');
        info.className = 'history-item__info';
        const txt = document.createElement('div');
        txt.className = 'history-item__text';
        txt.textContent = String(item.text_preview||item.text||'');
        const meta = document.createElement('div');
        meta.className = 'history-item__meta';
        [`${item.duration ?? 0}s`, fmtSize(item.file_size), fmt, timeAgo(item.created_at)].forEach(val => {
            const sp = document.createElement('span');
            sp.textContent = String(val);
            meta.appendChild(sp);
        });
        info.append(txt, meta);

        const actions = document.createElement('div');
        actions.className = 'history-item__actions';
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'icon-button icon-button--sm';
        delBtn.dataset.del = String(item.id ?? '');
        delBtn.title = 'Remover';
        const delIco = document.createElement('span');
        delIco.className = 'material-symbols-rounded';
        setIcon(delIco, 'delete');
        delBtn.appendChild(delIco);
        delBtn.onclick = e => {
            const delId = e.currentTarget.dataset.del;
            state.history = state.history.filter(it => String(it.id) !== String(delId));
            localStorage.setItem('voztts-history', JSON.stringify(state.history));
            showSnack('Removido', 'info', 'delete');
            renderHistory();
        };
        actions.appendChild(delBtn);

        d.append(playBtn, info, actions);
        f.appendChild(d);
    });
    el.histList.replaceChildren(f);
}
function clearHist() {
    if (!state.history.length) return;
    state.history = [];
    localStorage.setItem('voztts-history', JSON.stringify(state.history));
    showSnack('Historico limpo', 'info', 'delete_sweep');
    renderHistory();
}


// ═══ PRESETS ═══
function initPresets() {
    el.savePresetBtn.onclick = () => {
        el.text.blur();
        const name = el.presetName.value.trim();
        if (!name) return showSnack('Digite um nome para o preset.', 'error');
        
        const presets = getLocalPresets();
        presets[name] = {
            model: el.model.value,
            speed: parseFloat(el.speed.value),
            noise_scale: parseFloat(el.noise.value),
            noise_w: parseFloat(el.noiseW.value),
            sentence_silence: parseFloat(el.silence.value),
            format: state.format
        };
        
        localStorage.setItem('voztts-presets', JSON.stringify(presets));
        el.presetName.value = '';
        showSnack(`Preset "${name}" salvo!`, 'success', 'bookmark');
        renderPresets();
    };
    renderPresets();
}

function getLocalPresets() {
    try {
        const raw = localStorage.getItem('voztts-presets');
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function renderPresets() {
    const presets = getLocalPresets();
    el.presetsList.replaceChildren();
    const keys = Object.keys(presets);
    
    if (keys.length === 0) {
        const emptyP = document.createElement('p');
        emptyP.style.cssText = 'color: var(--c-on-surface-variant); font-size: 13px; text-align: center; margin: 8px 0; opacity: 0.7;';
        emptyP.textContent = 'Nenhum preset salvo';
        el.presetsList.appendChild(emptyP);
        return;
    }
    
    keys.forEach(name => {
        const item = presets[name];
        const row = document.createElement('div');
        row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 6px 8px; background: rgba(0,0,0,0.04); border-radius: 8px; font-size: 13px; gap: 8px; margin-bottom: 4px;';
        
        const label = document.createElement('span');
        label.textContent = name;
        label.style.cssText = 'font-weight: 500; color: var(--c-on-surface); cursor: pointer; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;';
        label.onclick = () => {
            el.text.blur();
            applyPreset(item);
            showSnack(`Preset "${name}" carregado!`, 'info', 'bookmark');
        };
        
        const actions = document.createElement('div');
        actions.style.cssText = 'display: flex; gap: 4px;';
        
        const delBtn = document.createElement('button');
        delBtn.className = 'icon-button icon-button--sm';
        const delIcon = document.createElement('span');
        delIcon.className = 'material-symbols-rounded';
        delIcon.style.fontSize = '16px';
        setIcon(delIcon, 'delete');
        delBtn.appendChild(delIcon);
        delBtn.title = 'Remover Preset';
        delBtn.style.padding = '2px';
        delBtn.onclick = () => {
            el.text.blur();
            const presets = getLocalPresets();
            delete presets[name];
            localStorage.setItem('voztts-presets', JSON.stringify(presets));
            showSnack(`Preset "${name}" removido`, 'info', 'delete');
            renderPresets();
        };
        
        row.appendChild(label);
        actions.appendChild(delBtn);
        row.appendChild(actions);
        el.presetsList.appendChild(row);
    });
}

function applyPreset(item) {
    if (item.model) el.model.value = item.model;
    if (item.speed !== undefined) { el.speed.value = item.speed; el.speedVal.textContent = parseFloat(item.speed).toFixed(1) + 'x'; }
    if (item.noise_scale !== undefined) { el.noise.value = item.noise_scale; el.noiseVal.textContent = parseFloat(item.noise_scale).toFixed(2); }
    if (item.noise_w !== undefined) { el.noiseW.value = item.noise_w; el.noiseWVal.textContent = parseFloat(item.noise_w).toFixed(2); }
    if (item.sentence_silence !== undefined) { el.silence.value = item.sentence_silence; el.silenceVal.textContent = parseFloat(item.sentence_silence).toFixed(1) + 's'; }
    if (item.format) {
        state.format = item.format;
        el.formatToggle.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.dataset.format === state.format));
    }
    initSliderFills();
    saveLocalSettings();
}


// ═══ MODELS ═══
async function loadModels() {
    let modelsData = null;
    try {
        const res = await fetch('api.php?route=models');
        const ctype = res.headers.get('content-type') || '';
        if (res.ok && ctype.includes('application/json')) {
            const d = await res.json();
            modelsData = d.models || null;
        }
    } catch {}

    if (!modelsData) {
        state.localMode = true;
        try {
            const resLocal = await fetch('models/models.json');
            if (resLocal.ok) modelsData = await resLocal.json();
        } catch {}
    }

    if (!modelsData) {
        modelsData = {
            'faber-medium': { name: 'Faber', gender: 'Masculino', quality: 'medium', description: 'Voz masculina clara e articulada' },
            'cadu-medium': { name: 'Cadu', gender: 'Masculino', quality: 'medium', description: 'Voz masculina natural e fluida' }
        };
    }

    state.models = modelsData;
    el.model.replaceChildren();
    for (const [id, m] of Object.entries(state.models)) {
        const o = document.createElement('option');
        o.value = id;
        o.textContent = `${m.name} (${m.gender})`;
        el.model.appendChild(o);
    }

    loadLocalSettings();
    updateModelDesc();
    el.model.onchange = () => { el.text.blur(); updateModelDesc(); saveLocalSettings(); };
    updateDynamicBadges();
}
function updateModelDesc() {
    const m = state.models[el.model.value];
    if (m) el.modelDesc.textContent = `${m.description||''} (${m.gender}, ${m.quality})`;
}


// Status
async function checkStatus() {
    try {
        const r = await fetch('api.php?route=models');
        const ctype = r.headers.get('content-type') || '';
        if (r.ok && ctype.includes('application/json')) {
            state.localMode = false;
            setStatus('ready', 'Pronto');
            return;
        }
    } catch {}
    state.localMode = true;
    setStatus('ready', 'Modo Local');
}
function setStatus(t,l) {
    const dot = el.statusChip.querySelector('.status-chip__dot');
    el.statusChip.querySelector('.status-chip__label').textContent = l;
    el.statusChip.classList.remove('loading');
    if (t==='ready') dot.style.background='#4CAF50';
    else if (t==='loading') { dot.style.background='var(--c-primary)'; el.statusChip.classList.add('loading'); }
    else dot.style.background='var(--c-error)';
}


// ═══ SNACKBAR ═══
let sbTo = null;
function showSnack(msg,type='info',icon='info') {
    clearTimeout(sbTo);
    el.snack.classList.remove('visible','success','error','info');
    void el.snack.offsetHeight;
    el.snackText.textContent = msg; setIcon(el.snackIcon, icon);
    el.snack.classList.add('visible',type);
    sbTo = setTimeout(() => el.snack.classList.remove('visible'), 3500);
}


// ═══ UTILS ═══
function estimateTimestamps(text, duration) {
    const words = text.split(/(\s+)/).filter(w => w.trim().length > 0);
    const totalChars = words.reduce((sum, w) => sum + w.length, 0);
    const ts = [];
    let cur = 0;
    for (const w of words) {
        const dur = (w.length / Math.max(1, totalChars)) * duration * 0.92;
        ts.push({ word: w, start: cur, end: cur + dur });
        cur += dur;
    }
    return ts;
}

function fmtTime(s) { if(!s||isNaN(s)) return '0:00'; return `${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,'0')}`; }
function fmtSize(b) { if(!b) return '0 B'; if(b<1024) return `${b} B`; if(b<1048576) return `${(b/1024).toFixed(1)} KB`; return `${(b/1048576).toFixed(1)} MB`; }
function timeAgo(ts) { const d=Math.floor(Date.now()/1000)-ts; if(d<60) return 'Agora'; if(d<3600) return `${Math.floor(d/60)}min`; if(d<86400) return `${Math.floor(d/3600)}h`; return `${Math.floor(d/86400)}d`; }
function esc(t) { return String(t ?? '').replace(/[&<>"\']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c])); }

function base64ToBlob(base64, mime) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], {type: mime});
}

function updateCounter() {
    if (el.counter && el.text) {
        el.counter.textContent = `${el.text.value.length.toLocaleString('pt-BR')} / 100.000`;
    }
}

function updateDynamicBadges(synthesisStats = null) {
    if (!el.resultMeta) return;

    if (synthesisStats) {
        state.lastStats = synthesisStats;
    }

    const activeFmt = (synthesisStats && synthesisStats.format)
        ? synthesisStats.format
        : (state.lastStats && state.lastStats.format ? state.lastStats.format : (state.format || 'wav'));
    const formatText = String(activeFmt).toUpperCase();
    const modelName = el.model && el.model.value ? String(state.models[el.model.value]?.name || el.model.value.replace('-medium', '').toUpperCase()) : 'FABER';
    const speedText = el.speed ? parseFloat(el.speed.value).toFixed(1) + 'x' : '1.0x';

    const makeBadge = (title, iconName, label) => {
        const b = document.createElement('span');
        b.className = 'badge';
        b.title = title;
        const ico = document.createElement('span');
        ico.className = 'material-symbols-rounded';
        ico.style.fontSize = '14px';
        setIcon(ico, iconName);
        b.append(ico, document.createTextNode(' ' + String(label)));
        return b;
    };

    const frag = document.createDocumentFragment();
    frag.append(
        makeBadge('Modelo de voz', 'record_voice_over', modelName),
        makeBadge('Velocidade', 'speed', speedText),
        makeBadge('Formato de download', 'audio_file', formatText)
    );

    if (state.lastStats) {
        frag.append(
            makeBadge('Tempo de processamento no servidor', 'memory', `${state.lastStats.processing_time}s`),
            makeBadge('Duração do áudio', 'schedule', `${state.lastStats.duration}s`),
            makeBadge('Tamanho do arquivo', 'inventory_2', fmtSize(state.lastStats.file_size))
        );
    }

    el.resultMeta.replaceChildren(frag);
}

function preventRangeChangeOnScroll() {
    const updateDisplayAndFill = (input, val) => {
        fillSlider(input);
        const displayMap = {
            'speedRange': { display: el.speedVal, suffix: 'x', dec: 1 },
            'noiseScale': { display: el.noiseVal, suffix: '', dec: 2 },
            'noiseW': { display: el.noiseWVal, suffix: '', dec: 2 },
            'sentenceSilence': { display: el.silenceVal, suffix: 's', dec: 1 },
            'historyLimit': { display: el.historyLimitVal, suffix: '', dec: 0 }
        };
        const config = displayMap[input.id];
        if (config && config.display) {
            config.display.textContent = config.suffix ? val.toFixed(config.dec) + config.suffix : val.toFixed(config.dec);
            if (input.id === 'historyLimit') config.display.textContent = Math.round(val);
        }
    };

    $$('input[type="range"]').forEach(input => {
        let startVal = parseFloat(input.value);
        let startX = 0, startY = 0;
        let isScrolling = false;
        let isTracking = false;
        let touchStarted = false;

        const min = parseFloat(input.min);
        const max = parseFloat(input.max);

        input.addEventListener('touchstart', e => {
            startVal = parseFloat(input.value);
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isScrolling = false;
            isTracking = true;
            touchStarted = true;
            input.dataset.touchScrolling = 'true';
        }, { passive: true });

        input.addEventListener('touchmove', e => {
            if (!touchStarted) return;

            const clientX = e.touches[0].clientX;
            const clientY = e.touches[0].clientY;

            if (isTracking) {
                const dx = Math.abs(clientX - startX);
                const dy = Math.abs(clientY - startY);
                if (dy > dx && dy > 8) {
                    isScrolling = true;
                    isTracking = false;
                } else if (dx > dy && dx > 8) {
                    isScrolling = false;
                    isTracking = false;
                    input.dataset.touchScrolling = 'false';
                }
            }

            if (isScrolling) {
                input.value = startVal;
                updateDisplayAndFill(input, startVal);
            }
        }, { passive: true });

        input.addEventListener('touchend', e => {
            if (!touchStarted) return;

            if (isTracking) {
                // Toque simples (tap/click), atualizar valor para a posição tocada
                const rect = input.getBoundingClientRect();
                const clientX = e.changedTouches[0].clientX;
                const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
                const val = min + pct * (max - min);
                input.value = val;
                input.dataset.touchScrolling = 'false';
                input.dispatchEvent(new Event('input'));
                input.dispatchEvent(new Event('change'));
            } else if (!isScrolling) {
                // Drag horizontal finalizado
                input.dispatchEvent(new Event('change'));
            }

            touchStarted = false;
            isScrolling = false;
            isTracking = false;
            input.dataset.touchScrolling = 'false';
        });

        // Intercepta e ignora os eventos nativos durante rolagem vertical
        input.addEventListener('input', e => {
            if (touchStarted && input.dataset.touchScrolling === 'true') {
                input.value = startVal;
                e.preventDefault();
                e.stopPropagation();
            }
        }, { capture: true });
    });
}

// ─── CARROSSEL DE PIADAS/DICAS NA TELA DE CARREGAMENTO ───
let currentSlideIndex = 0;

function initCarousel() {
    if (el.carouselPrevBtn) {
        el.carouselPrevBtn.onclick = () => {
            const slides = document.querySelectorAll('#carouselTrack .carousel-slide');
            if (!slides.length) return;
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            showSlideIndex(currentSlideIndex);
        };
    }
    if (el.carouselNextBtn) {
        el.carouselNextBtn.onclick = () => {
            const slides = document.querySelectorAll('#carouselTrack .carousel-slide');
            if (!slides.length) return;
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            showSlideIndex(currentSlideIndex);
        };
    }
    
    // Cliques nos dots indicadores
    const dots = document.querySelectorAll('#carouselDots .carousel-dot');
    dots.forEach((dot, idx) => {
        dot.onclick = () => {
            currentSlideIndex = idx;
            showSlideIndex(idx);
        };
    });
}

function startLoadingSlides() {
    currentSlideIndex = 0;
    showSlideIndex(currentSlideIndex);
}

function stopLoadingSlides() {
    // Carrossel puramente manual, sem intervalos ativos
}

function showSlideIndex(idx) {
    if (!el.carouselTrack) return;
    el.carouselTrack.style.transform = `translateX(-${idx * 100}%)`;
    
    const dots = document.querySelectorAll('#carouselDots .carousel-dot');
    dots.forEach((dot, dIdx) => {
        dot.classList.toggle('active', dIdx === idx);
    });
}

function initDonation() {
    const copyBtn = $('#copyPixBtn');
    const pixInput = $('#pixCodeInput');
    if (copyBtn && pixInput) {
        copyBtn.onclick = () => {
            pixInput.select();
            pixInput.setSelectionRange(0, 99999);
            navigator.clipboard.writeText(pixInput.value)
                .then(() => showSnack('Código PIX copiado com sucesso!', 'success', 'check_circle'))
                .catch(() => showSnack('Erro ao copiar código PIX.', 'error', 'error'));
        };
    }
}
