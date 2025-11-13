import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-file-upload',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./file-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="file-upload">
      <label class="file-upload__label">
        <span>{{ label() }}</span>
        <input
          type="file"
          class="file-upload__input"
          [attr.accept]="accept() ?? undefined"
          [attr.multiple]="multiple() ? '' : null"
          (change)="onFileChange($event)"
        />
      </label>
      <ul class="file-upload__list" *ngIf="files().length">
        <li *ngFor="let file of files(); trackBy: trackByName">{{ file.name }}</li>
      </ul>
    </div>
  `,
})
export class FileUploadComponent {
  readonly label = input<string>($localize`:File upload label|:Upload files`);
  readonly multiple = input<boolean>(false);
  readonly accept = input<string | null>(null);
  @Input() selected: readonly File[] = [];
  @Output() readonly selectedChange = new EventEmitter<readonly File[]>();

  readonly files = signal<readonly File[]>([]);

  constructor() {
    this.files.set(this.selected ?? []);
  }

  onFileChange(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const list = inputEl.files ? Array.from(inputEl.files) : [];
    const next = this.multiple() ? [...this.files(), ...list] : list;
    this.files.set(next);
    this.selectedChange.emit(next);
  }

  trackByName(_: number, file: File): string {
    return `${file.name}-${file.lastModified}`;
  }
}
