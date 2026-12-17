import { Component, signal } from '@angular/core';
import { CONTACT_EMAIL, WHATSAPP_URL, YOUTUBE_CHANNEL } from '../../site-config';

export interface TutorialVideo {
  title: string;
  /** ID del video de YouTube (lo que va después de youtu.be/ o de watch?v=) */
  youtubeId: string;
}

interface SupportProduct {
  id: string;
  name: string;
  description: string;
  topics: string[];
  accent: string;
  /** Lista de videos. Si está vacía, la tarjeta muestra "Próximamente". */
  videos: TutorialVideo[];
}

interface FaqItem {
  question: string;
  answer: string;
}


@Component({
  selector: 'app-soporte-ayuda',
  templateUrl: './soporte-ayuda.html',
  styleUrl: './soporte-ayuda.css',
})
export class SoporteAyuda {
  readonly youtubeChannel = YOUTUBE_CHANNEL;
  readonly whatsappUrl = WHATSAPP_URL;
  readonly contactEmail = CONTACT_EMAIL;

  // Para agregar un video: añade { title: '...', youtubeId: '...' } en la lista "videos" del producto.
  readonly products: SupportProduct[] = [
    {
      id: 'sife',
      name: 'SIFE Software Facturación Electrónica',
      description: 'Emite CFDI, administra clientes y consulta tus comprobantes desde un solo lugar.',
      topics: ['Antes de facturar', 'Elaboración de factura', 'Recibo electrónico de pago'],
      accent: 'yellow',
      videos: [
        { title: 'Parte 1: Puntos a considerar antes de realizar su factura', youtubeId: 'cKOGqidDZj0' },
        { title: 'Parte 2: Elaboración de factura', youtubeId: 'vBLJvhi3YUQ' },
        { title: 'Parte 3: Otras opciones de facturas', youtubeId: 'afsn3RuPcVw' },
        { title: 'Parte 4: Reporte de factura', youtubeId: 'deAj27zg4Ec' },
        { title: 'Parte 5: Recibo electrónico de pago', youtubeId: 'tlZZ5mSwVLc' },
      ],
    },
    {
      id: 'sir-pdv',
      name: 'SIR PDV Software para Restaurante (Escritorio y Móvil)',
      description: 'Controla las operaciones de tu restaurante, desde las ventas hasta el inventario.',
      topics: ['Alta de carta', 'Insumos e inventario', 'Configurar dispositivos móviles'],
      accent: 'yellow',
      videos: [
        { title: 'Demostración SIR 3.1', youtubeId: 'PIPSP-s3KKM' },
        { title: 'Alta de carta', youtubeId: 'iMGNWeMAlbw' },
        { title: 'Modificadores y complementos', youtubeId: 'ovl9Gkb_6Y0' },
        { title: 'Insumos parte 1', youtubeId: 'acfGC5HKQDY' },
        { title: 'Insumos parte 2', youtubeId: '-_SLtR_xTqQ' },
        { title: 'Insumos parte 3', youtubeId: 'stFHZaSrmNY' },
        { title: 'Inventario parte 1', youtubeId: 'dPP89lwTMWU' },
        { title: 'Reimprimir ticket', youtubeId: 'B3CTeXnmh5Q' },
        { title: 'Configurar dispositivos móviles parte 1', youtubeId: 'VbCucvF-NcY' },
        { title: 'Configurar dispositivos móviles parte 2', youtubeId: 'kCPo1o8PoBM' },
        { title: 'Crear y asignar recetas', youtubeId: 'c4dqG9DHgko' },
      ],
    },
    {
      id: 'admin-pdv',
      name: 'ADMIN PDV (Software de Punto de Venta)',
      description: 'Organiza productos, existencias y ventas para trabajar con mayor control.',
      topics: ['Alta de productos y usuarios', 'Tipos de venta y corte de caja', 'Facturación y tickets'],
      accent: 'blue',
      videos: [
        { title: 'Alta de productos', youtubeId: 'uc6uh08J_tc' },
        { title: 'Alta de usuarios', youtubeId: 'aoWnfJpwkjI' },
        { title: 'Alta de líneas', youtubeId: '97UT_a9uDg8' },
        { title: 'Agregar, modificar y eliminar clientes', youtubeId: 'O3upXOSeXoE' },
        { title: 'Venta básica', youtubeId: 'mBNLkS8z3qk' },
        { title: 'Venta a crédito', youtubeId: 'mp-J72S-LhY' },
        { title: 'Venta con transferencia, tarjeta y medios digitales', youtubeId: '58igsrJumGg' },
        { title: 'Venta mixta', youtubeId: '7f_w_Uz5BaY' },
        { title: 'Corte de caja', youtubeId: 'i4FHGuFUGC8' },
        { title: 'Compras', youtubeId: 'CV5WjAf6YcU' },
        { title: 'Traslados y traspasos', youtubeId: 'Ul5aIz1MJOQ' },
        { title: 'Ajuste exprés', youtubeId: 'WBLXDunAJtk' },
        { title: 'Factura desde la venta', youtubeId: 'TwooK3utZMI' },
        { title: 'Factura posterior a la venta', youtubeId: 'Gt8lqZ-LKwY' },
        { title: 'Configuración de impresora (parte 1)', youtubeId: 'Uu---yb2gqM' },
        { title: 'Configuración de ticket (parte 2)', youtubeId: 'WkT8MdP_nEU' },
        { title: 'Diseño de ticket', youtubeId: '0fP6L_cTKKY' },
        { title: 'Pagos y gastos', youtubeId: 'WsB7ncCa2YY' },
      ],
    },
    {
      id: 'nomina',
      name: 'Software Emisión de Recibos de Nómina',
      description: 'Genera recibos de nómina, realiza cálculos automáticos y timbra con facilidad.',
      topics: ['Registrar empleados', 'Emitir un recibo', 'Timbrar nómina'],
      accent: 'blue',
      videos: [],
    },
    {
      id: 'pediatrico',
      name: 'Software Pediátrico',
      description: 'Gestiona la información de tus pacientes y genera reportes médicos de forma eficiente.',
      topics: ['Registrar pacientes', 'Crear reportes médicos', 'Gestionar citas'],
      accent: 'blue',
      videos: [],
    },
  ];

  readonly faqs: FaqItem[] = [
    { question: '¿Cómo doy de alta a un usuario?', answer: '' },
    { question: '¿Cómo puedo facturar?', answer: '' },
    { question: '¿Cómo configuro mi aplicación por primera vez?', answer: '' },
    { question: '¿Dónde consulto mis reportes?', answer: '' },
  ];

  /** Producto cuyos tutoriales se muestran (por defecto el primero con videos). */
  readonly selectedId = signal<string>(this.products[0].id);

  activeFaq = -1;

  get selectedProduct(): SupportProduct {
    return this.products.find(p => p.id === this.selectedId()) ?? this.products[0];
  }

  selectProduct(id: string): void {
    this.selectedId.set(id);
    document.getElementById('tutoriales')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  videoUrl(video: TutorialVideo): string {
    return `https://www.youtube.com/watch?v=${video.youtubeId}`;
  }

  thumbnailUrl(video: TutorialVideo): string {
    return `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  }

  toggleFaq(index: number): void {
    this.activeFaq = this.activeFaq === index ? -1 : index;
  }
}
