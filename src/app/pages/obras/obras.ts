import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../core/site';
import { OBRAS } from '../../data/obras';
import { Icon } from '../../shared/icon/icon';
import { ArtImage } from '../../shared/image/art-image';
import { Lightbox, type LightboxItem } from '../../shared/lightbox/lightbox';

@Component({
  selector: 'app-obras',
  imports: [ArtImage, Icon, Lightbox],
  templateUrl: './obras.html',
  styleUrl: './obras.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Obras {
  protected readonly site = SITE;
  protected readonly obras = OBRAS;
  protected readonly lightboxItems: readonly LightboxItem[] = OBRAS.map((o) => ({
    key: o.image,
    alt: o.alt,
    caption: `${o.title} (${o.year}) · ${o.medium} · ${o.size}`,
  }));
}
