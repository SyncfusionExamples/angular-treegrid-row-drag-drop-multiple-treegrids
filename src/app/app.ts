import { Component } from '@angular/core';
import {
  PageService,
  RowDDService,
  SelectionService,
  TreeGridAllModule,
} from '@syncfusion/ej2-angular-treegrid';
import { dragData } from './jsontreegriddata';

@Component({
  selector: 'app-root',
  imports: [TreeGridAllModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [RowDDService, SelectionService, PageService],
})
export class App {
  public srcData: object[] = dragData;
  public destData: object[] = [];
  public thirdData: object[] = [];
  public pageOptions = { pageCount: 2 };
  public selectionOptions = { type: 'Multiple' };
  public srcDropOptions = { targetID: ['DestGrid', 'ThirdGrid'] };
  public destDropOptions = { targetID: ['TreeGrid', 'ThirdGrid'] };
  public thirdDropOptions = { targetID: ['TreeGrid', 'DestGrid'] };
}
