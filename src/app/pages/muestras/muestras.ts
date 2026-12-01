import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MUESTRAS } from '../../data/muestras';
import { ArtImage } from '../../shared/image/art-image';
import { Lightbox, type LightboxItem } from '../../shared/lightbox/lightbox';

@Component({
  selector: 'app-muestras',
  imports: [ArtImage, Lightbox],
  templateUrl: './muestras.html',
  styleUrl: './muestras.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Muestras {
  protected readonly muestras = MUESTRAS.map((muestra) => ({
    ...muestra,
    lightbox: muestra.images.map((img): LightboxItem => ({ ...img, caption: muestra.title })),
  }));
}
