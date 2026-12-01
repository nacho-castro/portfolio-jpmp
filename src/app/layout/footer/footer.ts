import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE, SOCIAL_LINKS, whatsappUrl } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly socials = SOCIAL_LINKS;
  protected readonly whatsapp = whatsappUrl();
  protected readonly year = new Date().getFullYear();
}
