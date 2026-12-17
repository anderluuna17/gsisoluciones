import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { CartService } from '../carrito-shop/cart.service';

interface MenuLink {
  label: string;
  /** Ruta interna, ej. '/producto/nomina' o '/store' */
  link: string;
  /** Ancla opcional dentro de la página, ej. 'paquetes' para /store#paquetes */
  fragment?: string;
}

interface MenuColumn {
  title: MenuLink;
  items: MenuLink[];
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  private readonly elementRef = inject(ElementRef);
  private readonly router = inject(Router);
  private readonly cart = inject(CartService);

  /** Mega menú de la tienda abierto / cerrado */
  protected readonly isStoreOpen = signal(false);
  /** Menú hamburguesa (celular) abierto / cerrado */
  protected readonly isMobileOpen = signal(false);

  /** Número total de piezas en el carrito */
  protected readonly cartCount = computed(() =>
    this.cart.items().reduce((total, item) => total + item.quantity, 0)
  );

  // ===== Contenido del mega menú de la tienda =====
  // Para agregar o cambiar un producto, edita estas listas.
  protected readonly storeMenu: MenuColumn[] = [
    {
      title: { label: 'Software', link: '/store', fragment: 'software' },
      items: [
        { label: 'SIFE Software Facturación Electrónica', link: '/producto/facturacion-electronica' },
        { label: 'SIR PDV para Restaurantes (Versión Escritorio)', link: '/producto/restaurante-escritorio' },
        { label: 'SIR PDV para Restaurantes (Versión Móvil)', link: '/producto/restaurante-movil' },
        { label: 'Software Emisión de Recibos de Nómina', link: '/producto/nomina' },
        { label: 'Software Pediátrico Expediente Clínico e Impresión de Receta', link: '/producto/software-pediatrico' },
        { label: 'ADMIN PDV Punto de Venta para Negocios', link: '/producto/punto-de-venta' },
        { label: 'Software Punto de Venta para Cafeterías', link: '/store', fragment: 'software' },
      ],
    },
    {
      title: { label: 'Periféricos', link: '/store', fragment: 'perifericos' },
      items: [
        { label: 'Lector de Códigos de Barras', link: '/store', fragment: 'perifericos' },
        { label: 'Cajón de Dinero', link: '/store', fragment: 'perifericos' },
        { label: 'Mini Printer 58MM', link: '/store', fragment: 'perifericos' },
        { label: 'Mini Printer 80MM', link: '/store', fragment: 'perifericos' },
      ],
    },
    {
      title: { label: 'Paquetes', link: '/store', fragment: 'paquetes' },
      items: [
        { label: 'Paquete Restaurante (SIR PDV incluido)', link: '/store', fragment: 'paquetes' },
        { label: 'Paquete de Periféricos', link: '/store', fragment: 'paquetes' },
        { label: 'Paquete Premium', link: '/store', fragment: 'paquetes' },
        { label: 'Paquete Básico', link: '/store', fragment: 'paquetes' },
        { label: 'Paquete Intermedio ADMIN', link: '/store', fragment: 'paquetes' },
      ],
    },
  ];

  private hoverCloseTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Cierra los menús cada vez que el usuario cambia de página
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.closeAll());
  }

  // ----- Mega menú: se abre al pasar el mouse (escritorio) o con la flecha ▾ -----
  openStoreMenu(): void {
    clearTimeout(this.hoverCloseTimer);
    if (!this.isMobile()) this.isStoreOpen.set(true);
  }

  scheduleCloseStoreMenu(): void {
    if (this.isMobile()) return;
    clearTimeout(this.hoverCloseTimer);
    this.hoverCloseTimer = setTimeout(() => this.isStoreOpen.set(false), 150);
  }

  toggleStoreMenu(): void {
    clearTimeout(this.hoverCloseTimer);
    this.isStoreOpen.update(open => !open);
  }

  toggleMobileMenu(): void {
    this.isMobileOpen.update(open => !open);
    if (!this.isMobileOpen()) this.isStoreOpen.set(false);
  }

  closeAll(): void {
    clearTimeout(this.hoverCloseTimer);
    this.isStoreOpen.set(false);
    this.isMobileOpen.set(false);
  }

  /** Lleva a la sección de contacto (está al final de todas las páginas) */
  goToContact(event: Event): void {
    event.preventDefault();
    this.closeAll();
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private isMobile(): boolean {
    return window.matchMedia('(max-width: 960px)').matches;
  }

  // Cierra los menús al hacer clic fuera del navbar
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeAll();
    }
  }

  // Cierra los menús con la tecla Escape
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeAll();
  }
}
