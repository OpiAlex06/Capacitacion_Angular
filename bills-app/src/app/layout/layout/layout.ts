import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { Footer } from '../footer/footer';
import { RouterOutlet } from '@angular/router';
import { signal } from '@angular/core';

@Component({
  selector: 'app-layout',
  imports: [Header, Sidebar, Footer, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit {
  private readonly router = inject(Router);
  showWelcome = signal(true);

  ngOnInit() {
    this.showWelcome.set(!this.router.url.includes('/gastos'));
    this.router.events.subscribe(() => {
      this.showWelcome.set(!this.router.url.includes('/gastos'));
    });
  }
}

