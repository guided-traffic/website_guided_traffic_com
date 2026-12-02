import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../../shared/icon/icon.component';
import { QuaderFlowComponent } from './quader-flow/quader-flow.component';

@Component({
  selector: 'app-quader',
  standalone: true,
  imports: [RouterLink, QuaderFlowComponent, IconComponent],
  templateUrl: './quader.component.html',
  styleUrls: ['../product-detail.scss', './quader.component.scss'],
})
export class QuaderComponent {}
