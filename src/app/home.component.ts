import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  serverRunning = false;
  serverStarting = false;

  constructor(private router: Router, private http: HttpClient) {}

  play() {
    this.router.navigate(['/seleccion-equipo']);
  }

  editTeams() {
    this.router.navigate(['/editar-equipos']);
  }

  editPlayers() {
    this.router.navigate(['/editar-jugadores']);
  }

  checkServer() {
    this.http.get('/api/clubs').subscribe({
      next: () => this.serverRunning = true,
      error: () => this.serverRunning = false
    });
  }

  startServer() {
    this.serverStarting = true;
    fetch('/start-backend', { method: 'POST' })
      .then(() => {
        setTimeout(() => {
          this.checkServer();
          this.serverStarting = false;
        }, 3000);
      })
      .catch(() => this.serverStarting = false);
  }

  ngOnInit() {
    this.checkServer();
  }
}
