import { Component } from '@angular/core';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../../site-config';

@Component({
  selector: 'app-contact-section',
  imports: [],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
})
export class ContactSection {
  readonly whatsappUrl = WHATSAPP_URL;
  readonly contactEmail = CONTACT_EMAIL;
}
