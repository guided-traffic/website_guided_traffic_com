import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { VIEW, drawFlow } from './quader-flow.geometry';

@Component({
  selector: 'app-quader-flow',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './quader-flow.component.html',
  styleUrls: ['./quader-flow.component.scss'],
  host: { 'aria-hidden': 'true' },
})
export class QuaderFlowComponent {
  readonly viewBox = `${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`;

  // Computed once; the browser plays the keyframes in it, no script runs for the motion
  readonly drawing = drawFlow();
}
