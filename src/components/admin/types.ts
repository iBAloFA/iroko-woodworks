export type AdminTab =
  | 'overview'
  | 'site'
  | 'products'
  | 'spaces'
  | 'journal'
  | 'extras'
  | 'woods'
  | 'media'
  | 'data';

export const adminTabs: { id: AdminTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'site', label: 'Site & Home' },
  { id: 'products', label: 'Collection' },
  { id: 'spaces', label: 'Spaces' },
  { id: 'journal', label: 'Journal' },
  { id: 'extras', label: 'Extras' },
  { id: 'woods', label: 'Timbers' },
  { id: 'media', label: 'Media' },
  { id: 'data', label: 'Publish & Backup' },
];

export const isAdminTab = (value: string | null): value is AdminTab =>
  adminTabs.some((tab) => tab.id === value);
