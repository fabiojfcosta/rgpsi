import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ViewportScroller, isPlatformBrowser } from '@angular/common';

const BOOKING_FORM_URL = 'https://forms.gle/RaHKvqjysMtBReD8A';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.scss'
})
export class MenubarComponent {
  public readonly items: MenuItem[] = [
    {
      label: 'Início',
      command: () => this.scrollToTop()
    },
    {
      label: 'Abordagem',
      command: () => this.onScrollToAnchor('approach')
    },
    {
      label: 'Informações',
      command: () => this.onScrollToAnchor('info')
    },
    {
      label: 'Condições',
      command: () => this.onScrollToAnchor('payment')
    },
    {
      label: 'Formação',
      command: () => this.onScrollToAnchor('studies')
    },
    {
      label: 'Contactos',
      command: () => this.onScrollToAnchor('contacts')
    },
    {
      label: 'Agende uma consulta',
      style: { 'margin-left': 'auto' },
      icon: 'pi pi-calendar-clock',
      command: () => this.openBookingForm()
    }
  ];

  public readonly itemsResponsive: MenuItem[] = [
    {
      label: 'Início',
      style: { 'padding': '2px' },
      command: () => this.scrollToTop()
    },
    {
      label: 'Contactos',
      command: () => this.onScrollToAnchor('contacts')
    },
    {
      label: 'Agendar',
      style: { 'margin-left': 'auto' },
      icon: 'pi pi-calendar-clock',
      command: () => this.openBookingForm()
    }
  ];

  constructor(
    private readonly scroller: ViewportScroller,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {
    // Leave room for the sticky menu bar so section titles aren't hidden under it
    this.scroller.setOffset([0, 70]);
  }

  scrollToTop(): void {
    this.scroller.scrollToPosition([0, 0]);
  }

  onScrollToAnchor(id: string): void {
    this.scroller.scrollToAnchor(id);
  }

  openBookingForm(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    // noopener/noreferrer: the opened page cannot access or redirect this tab
    window.open(BOOKING_FORM_URL, '_blank', 'noopener,noreferrer');
  }
}
