import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappUrl } from '../../core/site';
import { TALLERES } from '../../data/talleres';
import { Icon } from '../../shared/icon/icon';
import { ArtImage } from '../../shared/image/art-image';

@Component({
  selector: 'app-taller',
  imports: [ArtImage, Icon],
  templateUrl: './taller.html',
  styleUrl: './taller.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Taller {
  protected readonly talleres = TALLERES;
  protected readonly whatsapp = whatsappUrl(
    'Hola Jorgelina, quisiera recibir información sobre las clases del taller de arte.',
  );
}
