// ...existing code...
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeamService, Team } from '../../core/services/team.service';
import { FixtureService, Fixture } from '../../core/services/fixture.service';
import { StandingsService, StandingsRow } from '../../core/services/standings.service';
import { StarterSelectorComponent } from '../starter-selector/starter-selector.component';
import { FixtureListComponent } from '../fixture-list/fixture-list.component';
import { StandingsTableComponent } from '../standings-table/standings-table.component';
import { FixtureRoundComponent } from '../fixture-round/fixture-round.component';

@Component({
  selector: 'game-page',
  standalone: true,
  imports: [CommonModule, StarterSelectorComponent, FixtureListComponent, StandingsTableComponent, FixtureRoundComponent],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnInit {
  constructor(
    private teamService: TeamService,
    private fixtureService: FixtureService,
    private standingsService: StandingsService,
  private cdr: ChangeDetectorRef
  ) {}
  matchInterval: any = null;
  currentRoundIndex: number = 0;

  iniciarPartido() {
    // El round actual es un array de fixtures, tomar el fixture actual (por ejemplo, el primero)
    const round = this.rounds[this.currentRoundIndex];
    if (round && round.length > 0) {
      // Si solo hay un partido por ronda, tomar el primero
      const currentFixture = round[0];
      const homeClubId = currentFixture.homeClubId;
      const awayClubId = currentFixture.awayClubId;
      const homeTeam = this.teams.find(t => t.id === homeClubId);
      const awayTeam = this.teams.find(t => t.id === awayClubId);
      const homeStarters = homeTeam ? homeTeam.players.filter((p: any) => p.isStarter) : [];
      const awayStarters = awayTeam ? awayTeam.players.filter((p: any) => p.isStarter) : [];
      // Si tienes un servicio de simulación, llama aquí
      // this.matchLive.startSimulation(currentFixture.id, homeClubId, awayClubId, homeStarters, awayStarters);
      // Por ahora solo log
      console.log('Simular partido:', currentFixture, homeStarters, awayStarters);
    }
  }

  onNextRound() {
    console.log('[onNextRound] step antes:', this.step, 'currentRoundIndex:', this.currentRoundIndex);
    if (this.currentRoundIndex < this.rounds.length - 1) {
      this.currentRoundIndex++;
      // Volver a pantalla de selección de equipo y titulares para la siguiente fecha
      if (this.selectedTeamIndex !== null && this.teams[this.selectedTeamIndex]) {
        const oldTeam = this.teams[this.selectedTeamIndex];
        oldTeam.players.forEach((p: any) => { p.isStarter = false; });
        this.teamService.setStarters(oldTeam.id, []);
        this.selectedStarters = [];
        this.showLineupKey++;
      }
      this.fixtureService.setStep(2);
      this.step = 2;
      this.showLineup = false;
      setTimeout(() => {
        this.showLineup = true;
        this.cdr.detectChanges();
      }, 0);
      this.cdr.detectChanges();
    } else {
      // Calcular campeón y mostrar tabla final
      if (this.selectedTeamIndex !== null) {
        this.fixtureService.setChampion(this.teams[this.selectedTeamIndex]);
      }
      this.step = 4;
      this.cdr.detectChanges();
    }
    console.log('[onNextRound] step después:', this.step, 'currentRoundIndex:', this.currentRoundIndex);
  }

  onRoundUpdated(updatedRound: Fixture[]) {
    this.rounds[this.currentRoundIndex] = updatedRound;
    this.standings = this.standingsService.calculate(this.rounds, this.teams);
  }
  teams: Team[] = [];
  selectedTeamIndex: number | null = null;
  rounds: Fixture[][] = [];
  standings: StandingsRow[] = [];
  selectedStarters: any[] = [];
  step: number = 2;
  showLineup: boolean = true;
  showLineupKey: number = 0;


  ngOnInit() {
    this.teamService.getTeams().subscribe(teams => {
      this.teams = teams;
      const selectedTeam = this.teamService.getSelectedTeam();
      if (selectedTeam) {
        const idx = teams.findIndex(t => t.id === selectedTeam.id);
        this.selectedTeamIndex = idx !== -1 ? idx : null;
        // Inicializar rounds y standings al entrar
        this.fixtureService.createFullFixture().subscribe((rounds: Fixture[][]) => {
          this.rounds = rounds;
          this.standings = this.standingsService.calculate(this.rounds, this.teams);
          this.fixtureService.setCurrentMatchIndex(0);
        });
      }
    });
  }

  // selectTeam eliminado, la selección ocurre en TeamSelectionComponent

  onStartersConfirmed(starters: any[]) {
    if (this.selectedTeamIndex !== null && this.teams[this.selectedTeamIndex]) {
      const team = this.teams[this.selectedTeamIndex];
      // Limpiar titulares previos
      team.players.forEach((p: any) => { p.isStarter = false; });
      // Marcar los nuevos titulares
      starters.forEach((starter: any) => {
        const player = team.players.find((p: any) => p.uid === starter.uid);
        if (player) player.isStarter = true;
      });
      this.teamService.setStarters(team.id, starters);
      this.selectedStarters = starters;
      this.fixtureService.setStep(3);
      this.step = this.fixtureService.getStep();
      this.showLineup = false;
      setTimeout(() => {
        this.showLineup = true;
        this.cdr.detectChanges();
      }, 0);
      this.cdr.detectChanges();
    }
  }
}
