import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ViewportScroller, isPlatformBrowser } from '@angular/common';

export const BOOKING_FORM_URL = 'https://forms.gle/RaHKvqjysMtBReD8A';

interface NavLink {
  label: string;
  /** Element id to scroll to; null scrolls to the top of the page. */
  anchor: string | null;
}

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.scss'
})
export class MenubarComponent {
  /** Single list of sections, used by both the desktop and the phone menu. */
  public readonly links: NavLink[] = [
    { label: 'Início', anchor: null },
    { label: 'Abordagem', anchor: 'approach' },
    { label: 'Informações', anchor: 'info' },
    { label: 'Condições', anchor: 'payment' },
    { label: 'Formação', anchor: 'studies' },
    { label: 'Contactos', anchor: 'contacts' }
  ];

  /** Desktop tab menu. */
  public readonly items: MenuItem[] = [
    ...this.links.map(link => ({
      label: link.label,
      command: () => this.goTo(link)
    })),
    {
      label: 'Agende uma consulta',
      style: { 'margin-left': 'auto' },
      icon: 'pi pi-calendar-clock',
      command: () => this.openBookingForm()
    }
  ];

  public readonly bookingUrl = BOOKING_FORM_URL;

  /** Whether the phone dropdown menu is open. */
  public menuOpen = false;

  constructor(
    private readonly scroller: ViewportScroller,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {
    // Leave room for the sticky menu bar so section titles aren't hidden under it
    this.scroller.setOffset([0, 70]);
  }

  goTo(link: NavLink): void {
    this.menuOpen = false;
    if (link.anchor) {
      this.scroller.scrollToAnchor(link.anchor);
    } else {
      this.scroller.scrollToPosition([0, 0]);
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }

  openBookingForm(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    // noopener/noreferrer: the opened page cannot access or redirect this tab
    window.open(BOOKING_FORM_URL, '_blank', 'noopener,noreferrer');
  }
}
