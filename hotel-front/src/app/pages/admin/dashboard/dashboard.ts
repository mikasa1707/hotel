import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChartConfiguration, ChartType } from 'chart.js';

import { DashboardService } from '../../../core/services/dashboard';
import { BaseChartDirective } from 'ng2-charts';
import { SocketService } from '../../../core/services/socket';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  data: any;

  chartType: ChartType = 'doughnut';

  chartData: ChartConfiguration<'doughnut'>['data'] =
    {
      labels: ['Occupées', 'Disponibles'],
      datasets: [
        {
          data: [5, 10],
        },
      ],
    };

  constructor(
    private readonly dashboardService: DashboardService,
    private readonly socketService: SocketService,
  ) { }

  ngOnInit(): void {
    this.socketService.onReservation((data: any) => {
      console.log('Nouvelle réservation:', data);
      this.load();
    });
  }

  load() {
    this.dashboardService
      .stats()
      .subscribe((res: any) => {
        this.data = res;

        this.chartData.datasets[0].data = [
          res.chambresOccupees,
          res.chambresDisponibles,
        ];
      });
  }
}