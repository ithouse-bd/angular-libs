// Code snippets shown beside each table example on the demo page.
// Kept as separate template-literal exports so the component file stays readable.

export const clientTs = `import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  TableActionEvent, TableCellCopyEvent, TableCellDirective,
  TableColumn, TableComponent, TableFilterDirective,
  TableRowAction, TableRowActionsDirective, TableRowDetailDirective,
  TableRowEvent, TableRowMenuDirective,
  TableSelectionAction, TableSelectionActionEvent,
} from '@ithouse-bd/ngx-table';

type Gender = 'Male' | 'Female';
type StudentStatus = 'Active' | 'Inactive';

interface Student {
  id: number; sl: number; studentId: string; roll: number;
  name: string; gender: Gender; religion: string;
  fatherName: string; motherName: string; guardianMobile: string;
  status: StudentStatus;
}

const STUDENTS: Student[] = [ /* 13 rows */ ];

@Component({
  selector: 'app-table-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TableComponent, TableCellDirective, TableFilterDirective,
            TableRowActionsDirective, TableRowDetailDirective, TableRowMenuDirective],
  templateUrl: './table-demo.component.html',
})
export class TableDemoComponent {
  readonly students = STUDENTS;

  readonly studentColumns: TableColumn<Student>[] = [
    { key: 'sl',        header: 'SL',         width: '64px',  align: 'center' },
    { key: 'studentId', header: 'Student ID', width: '120px', filterPlaceholder: 'ID…', aggregate: 'count' },
    { key: 'roll',      header: 'Roll',       width: '72px',  align: 'center', filterType: 'number', aggregate: { type: 'avg', label: 'Avg' } },
    { key: 'name',      header: 'Name',       minWidth: '190px' },
    { key: 'gender',    header: 'Gender',     filterType: 'select', filterOptions: [{ label: 'Male', value: 'Male' }, { label: 'Female', value: 'Female' }] },
    { key: 'religion',  header: 'Religion',   filterType: 'select', filterOptions: [{ label: 'Islam', value: 'Islam' }, { label: 'Hinduism', value: 'Hinduism' }] },
    { key: 'fatherName',    header: "Father's Name",    minWidth: '210px', filterable: false },
    { key: 'motherName',    header: "Mother's Name",    minWidth: '200px', filterable: false },
    { key: 'guardianMobile', header: "Guardian's Mobile" },
    { key: 'status',    header: 'Status', align: 'center', filterType: 'select',
      filterOptions: [{ label: 'Active', value: 'Active' }, { label: 'Inactive', value: 'Inactive' }] },
  ];

  readonly studentActions: TableRowAction<Student>[] = [
    { id: 'view', label: 'View' },
    { id: 'delete', label: 'Delete', class: 'is-danger' },
  ];

  readonly studentSelectionActions: TableSelectionAction<Student>[] = [
    { id: 'export', label: 'Export selected' },
    { id: 'delete', label: 'Delete', class: 'is-danger' },
  ];

  selectedStudents: Student[] = [];
  lastAction = '';
  pageSize = 10;
  studentFilters = true;

  onStudentClick(event: TableRowEvent<Student>): void { this.lastAction = \`Row: \${event.row.name}\`; }
  onCellCopy(event: TableCellCopyEvent<Student>): void { this.lastAction = \`Copied \${event.column?.header ?? 'row'}: \${event.value}\`; }
  onStudentMenu(action: string, row: Student): void { this.lastAction = \`\${action}: \${row.name}\`; }
  onStudentAction(event: TableActionEvent<Student>): void { this.lastAction = \`\${event.action.label}: \${event.row.name} (row \${event.index + 1})\`; }
  onSelectionAction(event: TableSelectionActionEvent<Student>): void { this.lastAction = \`\${event.action.label}: \${event.rows.length} row(s)\`; }
  onPageSizeChange(value: number | string): void { this.pageSize = Number(value); }
}`;

export const clientHtml = `<ith-table
  title="Student List"
  ariaLabel="Student list"
  countSuffix="items"
  [data]="students"
  [columns]="studentColumns"
  selectionMode="multi"
  [rowActions]="studentActions"
  [pageSize]="pageSize"
  [pageSizeOptions]="[10, 20, 50]"
  [showFilters]="studentFilters"
  [rowClickable]="true"
  [copyable]="true"
  [showColumnPicker]="true"
  [showDensityToggle]="true"
  [showExport]="true"
  [showViews]="true"
  exportFileName="students"
  [resizable]="true"
  [reorderable]="true"
  [selectionActions]="studentSelectionActions"
  storageKey="ith-table-students"
  [stickySelection]="true"
  [stickyActions]="true"
  [(selected)]="selectedStudents"
  (pageSizeChange)="onPageSizeChange($event)"
  (rowClick)="onStudentClick($event)"
  (actionClick)="onStudentAction($event)"
  (selectionAction)="onSelectionAction($event)"
  (cellCopy)="onCellCopy($event)">

  <!-- Expandable row detail -->
  <ng-template ithTableRowDetail let-row>
    <div class="demo-detail">
      <div><span>Student ID</span><strong>{{ row.studentId }}</strong></div>
      <div><span>Roll</span><strong>{{ row.roll }}</strong></div>
      <div><span>Father</span><strong>{{ row.fatherName }}</strong></div>
      <div><span>Mother</span><strong>{{ row.motherName }}</strong></div>
      <div><span>Guardian mobile</span><strong>{{ row.guardianMobile }}</strong></div>
      <div><span>Religion</span><strong>{{ row.religion }}</strong></div>
    </div>
  </ng-template>

  <!-- Custom cell -->
  <ng-template ithTableCell="status" let-value="value">
    <span class="demo-status" [class.demo-status-active]="value === 'Active'">{{ value }}</span>
  </ng-template>

  <!-- Right-click row menu -->
  <ng-template ithTableRowMenu let-row>
    <button type="button" class="demo-menu-item" (click)="onStudentMenu('View', row)">View details</button>
    <button type="button" class="demo-menu-item" (click)="onStudentMenu('Copy ID', row)">Copy student ID</button>
    <button type="button" class="demo-menu-item demo-menu-danger" (click)="onStudentMenu('Delete', row)">Delete</button>
  </ng-template>

  <!-- Custom column filter control -->
  <ng-template ithTableFilter="name" let-value let-setFn="setValue">
    <div class="demo-filter">
      <input type="text" class="demo-filter-input" [value]="value"
             placeholder="Name…" aria-label="Filter by name"
             (input)="setFn($any($event.target).value)" />
      @if (value) {
        <button type="button" class="demo-filter-clear" (click)="setFn('')" aria-label="Clear name filter">×</button>
      }
    </div>
  </ng-template>
</ith-table>`;

export const serverTs = `import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { TableColumn, TableComponent, TableRowActionsDirective, TableSort } from '@ithouse-bd/ngx-table';

interface ServerUser { id: number; name: string; email: string; role: string; lastActive: string; }

const ROLES = ['Admin', 'Editor', 'Viewer', 'Manager'];
// ALL_USERS: 47 generated rows (demo data)

@Component({
  selector: 'app-server-table-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TableComponent, TableRowActionsDirective],
  templateUrl: './server-demo.component.html',
})
export class ServerTableDemoComponent implements OnInit {
  readonly serverColumns: TableColumn<ServerUser>[] = [
    { key: 'id',    header: '#',     width: '64px', align: 'center', filterType: 'number' },
    { key: 'name',  header: 'Name',  minWidth: '160px' },
    { key: 'email', header: 'Email', minWidth: '240px' },
    { key: 'role',  header: 'Role',  filterType: 'select', filterOptions: ROLES.map(r => ({ label: r, value: r })) },
    { key: 'lastActive', header: 'Last active' },
  ];

  readonly serverRows = signal<ServerUser[]>([]);
  readonly serverTotal = signal(0);
  readonly serverLoading = signal(false);
  readonly serverSearch = signal('');
  readonly serverSort = signal<TableSort | null>({ key: 'id', direction: 'asc' });
  readonly serverPage = signal(1);
  readonly serverPageSize = signal(5);
  readonly serverFilters = signal<Record<string, string>>({});

  private serverTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void { this.loadServerPage(); }

  onServerSearch(term: string): void { this.serverSearch.set(term); this.serverPage.set(1); this.loadServerPage(); }
  onServerSort(sort: TableSort | null): void { this.serverSort.set(sort); this.loadServerPage(); }
  onServerFilters(filters: Record<string, string>): void { this.serverFilters.set(filters); this.serverPage.set(1); this.loadServerPage(); }
  onServerPage(page: number): void { this.serverPage.set(page); this.loadServerPage(); }
  onServerPageSize(pageSize: number | string): void { this.serverPageSize.set(Number(pageSize)); this.serverPage.set(1); this.loadServerPage(); }

  /** Fake API: filters, sorts and slices a local dataset after a short delay. */
  private loadServerPage(): void {
    this.serverLoading.set(true);
    clearTimeout(this.serverTimer);
    this.serverTimer = setTimeout(() => {
      const term = this.serverSearch().trim().toLowerCase();
      const filters = this.serverFilters();
      let rows = ALL_USERS.filter((user) => {
        const matchesSearch = !term || user.name.toLowerCase().includes(term)
          || user.email.toLowerCase().includes(term) || user.role.toLowerCase().includes(term);
        const matchesFilters = (Object.keys(filters) as (keyof ServerUser)[])
          .every((key) => !filters[key] || String(user[key]) === filters[key]);
        return matchesSearch && matchesFilters;
      });
      const activeSort = this.serverSort();
      if (activeSort) {
        const { key, direction } = activeSort;
        const factor = direction === 'asc' ? 1 : -1;
        rows = [...rows].sort((a, b) => String(a[key as keyof ServerUser] ?? '')
          .localeCompare(String(b[key as keyof ServerUser] ?? ''), undefined, { numeric: true }) * factor);
      }
      const size = Math.max(1, this.serverPageSize());
      const pageCount = Math.max(1, Math.ceil(rows.length / size));
      const page = Math.min(Math.max(1, this.serverPage()), pageCount);
      this.serverPage.set(page);
      this.serverTotal.set(rows.length);
      this.serverRows.set(rows.slice((page - 1) * size, page * size));
      this.serverLoading.set(false);
    }, 400);
  }
}`;

export const serverHtml = `<ith-table
  title="User Directory"
  ariaLabel="User directory"
  countSuffix="users"
  mode="server"
  [data]="serverRows()"
  [columns]="serverColumns"
  [total]="serverTotal()"
  [loading]="serverLoading()"
  [search]="serverSearch()"
  [sort]="serverSort()"
  [page]="serverPage()"
  [pageSize]="serverPageSize()"
  [pageSizeOptions]="[5, 10, 25]"
  selectionMode="multi"
  [showFilters]="true"
  actionsHeader="Open"
  (searchChange)="onServerSearch($event)"
  (sortChange)="onServerSort($event)"
  (pageChange)="onServerPage($event)"
  (pageSizeChange)="onServerPageSize($event)"
  (filterChange)="onServerFilters($event)">
  <ng-template ithTableRowActions let-row>
    <button type="button" class="btn btn-sm btn-outline-primary" (click)="onUserAction(row)">
      Open {{ row.id }}
    </button>
  </ng-template>
</ith-table>`;