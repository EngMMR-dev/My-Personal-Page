import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { Photo } from './gallery';

@Component({
  selector: 'app-photo-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="photo-gallery" [class.square-gallery]="square" [class.portrait-gallery]="portrait">
      <button type="button" class="photo-tile" *ngFor="let photo of photos; let i = index" (click)="open(i)">
        <img [src]="photo.thumbnail?.src ?? photo.src" [alt]="photo.caption" loading="lazy">
        <span *ngIf="showCaptions">{{ photo.caption }}</span>
      </button>
      <div class="photo-placeholder" *ngFor="let slot of (showPlaceholders ? emptySlots : [])">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3"/>
          <path d="m5 16 5-5 4 4 3-3 4 4"/>
          <circle cx="16" cy="8" r="1.5"/>
        </svg>
        <span>{{ placeholderLabel }}</span>
      </div>
    </div>
    <dialog #viewer class="photo-viewer" (click)="backdrop($event)" (keydown)="onKey($event)">
      <div class="viewer-content">
        <button type="button" class="viewer-close" (click)="viewer.close()" [attr.aria-label]="closeLabel">×</button>
        <img *ngIf="photos[selected] as photo" [src]="photo.src" [alt]="photo.caption" loading="lazy"
          [style.aspect-ratio]="photo.thumbnail?.aspectRatio"
          [style.background]="photo.thumbnail ? 'url(' + photo.thumbnail.src + ') center / contain no-repeat' : null">
        <div class="viewer-footer">
          <p>{{ photos[selected]?.caption }}</p>
          <div class="viewer-controls" *ngIf="photos.length > 1">
            <button type="button" (click)="move(-1)" [attr.aria-label]="previousLabel">←</button>
            <button type="button" (click)="move(1)" [attr.aria-label]="nextLabel">→</button>
          </div>
        </div>
      </div>
    </dialog>
  `
})
export class PhotoGalleryComponent {
  @Input() photos: Photo[] = [];
  @Input() square = false;
  @Input() portrait = false;
  @Input() showCaptions = true;
  @Input() showPlaceholders = false;
  @Input() placeholderLabel = 'Foto a adicionar';
  readonly emptySlots = [0, 1];
  @Input() closeLabel = 'Fechar';
  @Input() previousLabel = 'Anterior';
  @Input() nextLabel = 'Próxima';
  @ViewChild('viewer') private viewer!: ElementRef<HTMLDialogElement>;
  selected = 0;
  open(index: number): void {
    this.selected = index;
    this.viewer.nativeElement.showModal();
  }
  move(direction: number): void {
    if (this.photos.length) this.selected = (this.selected + direction + this.photos.length) % this.photos.length;
  }
  backdrop(event: MouseEvent): void {
    if (event.target === this.viewer.nativeElement) this.viewer.nativeElement.close();
  }
  onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      this.move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }
}
