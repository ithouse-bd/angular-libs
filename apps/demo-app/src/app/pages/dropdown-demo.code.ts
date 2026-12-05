export const basicTs = `basicOptions: DropdownOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'grape', label: 'Grape' },
];

onSelectionChange(event: unknown): void {
  console.log('Selection changed:', event);
}`;

export const basicHtml = `<ith-dropdown
  [options]="basicOptions"
  placeholder="Select a fruit"
  (selectionChange)="onSelectionChange($event)">
</ith-dropdown>`;

export const multiTs = `countries: DropdownOption[] = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'in', label: 'India' },
  { value: 'bd', label: 'Bangladesh' },
];

onMultiSelectionChange(event: unknown): void {
  console.log('Multi selection changed:', event);
}`;

export const multiHtml = `<ith-dropdown
  [options]="countries"
  [multiple]="true"
  [searchable]="true"
  placeholder="Select countries"
  (selectionChange)="onMultiSelectionChange($event)">
</ith-dropdown>`;

export const groupedTs = `groupedOptions: DropdownOption[] = [
  { value: 'ny', label: 'New York', group: 'USA' },
  { value: 'la', label: 'Los Angeles', group: 'USA' },
  { value: 'chicago', label: 'Chicago', group: 'USA' },
  { value: 'london', label: 'London', group: 'UK' },
  { value: 'manchester', label: 'Manchester', group: 'UK' },
  { value: 'edinburgh', label: 'Edinburgh', group: 'UK' },
  { value: 'tokyo', label: 'Tokyo', group: 'Japan' },
  { value: 'osaka', label: 'Osaka', group: 'Japan' },
];`;

export const groupedHtml = `<ith-dropdown
  [options]="groupedOptions"
  [groupBy]="'group'"
  placeholder="Select a city">
</ith-dropdown>`;

export const pageableTs = `largeOptions: DropdownOption[] = Array.from({ length: 100 }, (_, i) => ({
  value: i + 1,
  label: \`Item \${i + 1}\`,
}));`;

export const pageableHtml = `<ith-dropdown
  [options]="largeOptions"
  [pageable]="true"
  [pageSize]="10"
  [searchable]="true"
  placeholder="Search from large list">
</ith-dropdown>`;

export const infiniteTs = `// reuses largeOptions (100 items)`;

export const infiniteHtml = `<ith-dropdown
  [options]="largeOptions"
  [infiniteScroll]="true"
  [pageSize]="20"
  [searchable]="true"
  placeholder="Scroll to load more…">
</ith-dropdown>`;

export const disabledTs = `disabledOptions: DropdownOption[] = [
  { value: 'opt1', label: 'Available Option' },
  { value: 'opt2', label: 'Disabled Option', disabled: true },
  { value: 'opt3', label: 'Another Available Option' },
  { value: 'opt4', label: 'Also Disabled', disabled: true },
];`;

export const disabledHtml = `<ith-dropdown
  [options]="disabledOptions"
  placeholder="Some options disabled">
</ith-dropdown>`;