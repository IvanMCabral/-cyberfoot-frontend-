import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TeamService, Team } from '../../core/services/team.service';

@Component({
  selector: 'team-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team-selection.component.html',
  styleUrls: ['./team-selection.component.scss']
})
export class TeamSelectionComponent implements OnInit {
  teams: Team[] = [];
  selectedTeam: Team | null = null;

  constructor(private teamService: TeamService, private router: Router) {}

  ngOnInit() {
    this.teamService.getTeams().subscribe(teams => {
      this.teams = teams;
    });
  }

  selectTeam(team: Team) {
    this.selectedTeam = team;
  }

  confirmSelection() {
    if (this.selectedTeam) {
      this.teamService.setSelectedTeam(this.selectedTeam);
      this.router.navigate(['/jugar']);
    }
  }
}
