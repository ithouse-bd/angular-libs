import { ChangeDetectionStrategy, Component, OnInit, inject, input, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface SourceFile {
  label: string;
  url: string;
}

@Component({
  selector: 'app-source-viewer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sv">
      <div class="sv-tabs">
        @for (f of files(); track f.url) {
          <button type="button" class="sv-tab" [class.sv-active]="active() === f.label"
                  (click)="active.set(f.label)">{{ f.label }}</button>
        }
      </div>
      @if (loading()) {
        <p class="sv-status">Loading source…</p>
      } @else if (error()) {
        <p class="sv-status sv-error">
          {{ error() }}
          <a [href]="activeUrl()" target="_blank" rel="noopener">Open on GitHub</a>
        </p>
      } @else {
        <pre class="sv-code"><code>{{ contents()[active()] }}</code></pre>
      }
    </div>
  `,
  styles: [`
    .sv { display: flex; flex-direction: column; }
    .sv-tabs { display: flex; gap: 4px; margin-bottom: 8px; flex-wrap: wrap; }
    .sv-tab {
      padding: 4px 10px; font-size: 12px; border: 1px solid #374151;
      background: #1f2937; color: #9ca3af; border-radius: 6px; cursor: pointer;
    }
    .sv-tab.sv-active { background: #374151; color: #f3f4f6; border-color: #4b5563; }
    .sv-status { padding: 12px; font-size: 13px; color: #9ca3af; }
    .sv-error { color: #f87171; }
    .sv-error a { color: #60a5fa; margin-left: 6px; }
    .sv-code {
      margin: 0; padding: 14px 16px; background: #111827; color: #e5e7eb;
      border-radius: 8px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12.5px; line-height: 1.55; white-space: pre; overflow: auto;
      max-height: 60vh;
    }
    .sv-code code { font-family: inherit; color: inherit; background: none; padding: 0; }
  `],
})
export class SourceViewerComponent implements OnInit {
  readonly files = input.required<SourceFile[]>();

  readonly contents = signal<Record<string, string>>({});
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly active = signal('');

  private readonly http = inject(HttpClient);

  ngOnInit(): void {
    const files = this.files();
    if (!files.length) { this.loading.set(false); return; }
    this.active.set(files[0].label);
    let pending = files.length;
    for (const f of files) {
      this.http.get(f.url, { responseType: 'text' }).subscribe({
        next: (text) => {
          this.contents.update((c) => ({ ...c, [f.label]: text }));
          if (--pending === 0) this.loading.set(false);
        },
        error: () => {
          this.error.set('Could not load ' + f.label + '.');
          if (--pending === 0) this.loading.set(false);
        },
      });
    }
  }

  activeUrl(): string {
    return this.files().find((f) => f.label === this.active())?.url ?? '';
  }
}
