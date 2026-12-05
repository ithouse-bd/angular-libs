export const areaTs = `// Delivery area cascader — lazy-loaded children, server-side search, edit a saved record
<ith-cascader
  [options]="areaRoots"
  [loadChildren]="loadAreaChildren"
  [resolveValue]="resolveAreaValue"
  [searchFn]="searchAreas"
  [levelPlaceholders]="areaPlaceholders"
  loadingText="Loading…"
  ariaLabel="Select delivery area"
  [(value)]="deliveryArea"
  (selectionChange)="onAreaChange($event)">
</ith-cascader>

// Component (TypeScript) — key parts
readonly areaRoots: CascaderOption[] = [ /* divisions, children loaded lazily */ ];

loadAreaChildren = (parent: CascaderOption): Observable<CascaderOption[]> =>
  this.areaService.getChildren(parent.value);   // simulated 600 ms API

resolveAreaValue = (value: any): Observable<CascaderOption[]> =>
  this.areaService.resolvePath(value);          // root → leaf trail for editing

searchAreas = (term: string): Observable<CascaderSearchResult[]> =>
  this.areaService.search(term);                // 300 ms debounce + 400 ms request

areaPlaceholders = ['Select Division', 'Select District', 'Select Sub-district'];

onAreaChange(e: CascaderChangeEvent): void { this.areaPath = e.path.map(p => p.label).join(' › '); }

loadSavedArea(): void { this.deliveryArea = 'uttara'; }   // triggers resolveValue`;

export const areaHtml = `<div class="col-md-6">
  <label class="form-label">Select Delivery Area <span class="text-danger">*</span></label>
  <ith-cascader
    [options]="areaRoots"
    [loadChildren]="loadAreaChildren"
    [resolveValue]="resolveAreaValue"
    [searchFn]="searchAreas"
    [levelPlaceholders]="areaPlaceholders"
    loadingText="Loading…"
    ariaLabel="Select delivery area"
    [(value)]="deliveryArea"
    (selectionChange)="onAreaChange($event)">
  </ith-cascader>
  <p class="text-muted small mt-2 mb-0">
    Value: <code>{{ deliveryArea ?? '—' }}</code>
    @if (areaPath) { · Path: {{ areaPath }} }
  </p>
  <button type="button" class="btn btn-sm btn-outline-secondary mt-2" (click)="loadSavedArea()">
    Edit a saved record (Uttara)
  </button>
</div>`;

export const categoryTs = `// Product category cascader — static tree, two-way bound value
<ith-cascader
  [options]="categories"
  placeholder="Select category"
  ariaLabel="Select product category"
  [(value)]="category"
  (selectionChange)="onCategoryChange($event)">
</ith-cascader>

// Component (TypeScript) — key parts
readonly categories: CascaderOption[] = [
  { value: 'electronics', label: 'Electronics', children: [
      { value: 'phones', label: 'Phones', children: [
          { value: 'smartphones', label: 'Smartphones' },
          { value: 'accessories', label: 'Accessories' },
      ]},
      { value: 'computers', label: 'Computers' },
  ]},
  { value: 'clothing', label: 'Clothing', children: [
      { value: 'men', label: "Men's" },
      { value: 'women', label: "Women's" },
  ]},
];

category: string | null = null;
categoryPath = '';

onCategoryChange(e: CascaderChangeEvent): void {
  this.category = e.value;
  this.categoryPath = e.path.map(p => p.label).join(' › ');
}`;

export const categoryHtml = `<div class="col-md-6">
  <label class="form-label">Product category</label>
  <ith-cascader
    [options]="categories"
    placeholder="Select category"
    ariaLabel="Select product category"
    [(value)]="category"
    (selectionChange)="onCategoryChange($event)">
  </ith-cascader>
  <p class="text-muted small mt-2 mb-0">
    Value: <code>{{ category ?? '—' }}</code>
    @if (categoryPath) { · Path: {{ categoryPath }} }
  </p>
</div>`;