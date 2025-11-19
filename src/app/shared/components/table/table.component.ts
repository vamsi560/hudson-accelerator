import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';

export interface TableColumn {
  key: string;
  label: string;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [MatTableModule, MatSortModule, MatPaginatorModule],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent<T extends Record<string, unknown>> {
  get displayedColumns(): string[] {
    return this.columns ? this.columns.map(col => col.key) : [];
  }
  @Input({ required: true }) columns!: TableColumn[];
  @Input({ required: true }) data!: T[];
  @Input() pageSize = 10;
  @Input() pageSizeOptions: number[] = [5, 10, 25, 50];
  @Input() showPaginator = true;
  @Input() showSort = true;
  @Input() ariaLabel: string | null = null;
  @Output() rowClick = new EventEmitter<T>();

  protected readonly dataSourceSignal = signal<any[]>([]);
  protected readonly columnsSignal = signal<any[]>([]);
  protected readonly displayedColumnsSignal = signal<string[]>([]);
  protected readonly showPaginatorSignal = signal(this.showPaginator);

  ngOnInit() {
  this.dataSourceSignal.set(this.data);
  this.columnsSignal.set(this.columns);
  }
  protected readonly tableData = signal(this.data);

  onRowClick(row: T) {
    this.rowClick.emit(row);
  }
}
