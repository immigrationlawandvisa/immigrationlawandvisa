import site from '../data/site.json';

// Page bodies are copied from the original site; they mark the phone number as {{PHONE}}.
export const fill = (html: string) => html.replaceAll('{{PHONE}}', site.phone);
