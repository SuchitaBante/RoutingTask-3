import { Component, Input, OnInit } from '@angular/core';
import { Ifairs } from '../../models/Ifairs';

@Component({
  selector: 'app-fairscard',
  templateUrl: './fairscard.component.html',
  styleUrls: ['./fairscard.component.scss']
})
export class FairscardComponent implements OnInit {
@Input() fairsObj!:Ifairs
  constructor() { }

  ngOnInit(): void {
  }

}
