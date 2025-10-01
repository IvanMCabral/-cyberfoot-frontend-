


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { TeamLineupComponent } from './components/team-lineup/team-lineup.component';
import { StarterSelectorComponent } from './components/starter-selector/starter-selector.component';
import { FixtureListComponent } from './components/fixture-list/fixture-list.component';
import { MatchResultComponent } from './components/match-result/match-result.component';
import { FixtureRoundComponent } from './components/fixture-round/fixture-round.component';
import { StandingsTableComponent } from './components/standings-table/standings-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet, HttpClientModule, TeamLineupComponent, StarterSelectorComponent, FixtureListComponent, MatchResultComponent, FixtureRoundComponent, StandingsTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}