import { Component, OnInit } from '@angular/core';
import { Ifairs } from '../../models/Ifairs';
import { FairService } from '../../services/fair.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-fairsdashboard',
  templateUrl: './fairsdashboard.component.html',
  styleUrls: ['./fairsdashboard.component.scss']
})
export class FairsdashboardComponent implements OnInit {
fairsArr:Ifairs[]=[]
  constructor(private fairservice: FairService , private routes:ActivatedRoute, private router:Router) { }

  ngOnInit(): void {
    this.getFairs()
  }
  getFairs(){
    this.fairservice.fetchfairs().subscribe({
      next:res=>{
        this.fairsArr=res;
        if(this.fairsArr.length> 0 && ! this.routes.firstChild){
          this.router.navigate(
            [this.fairsArr[0].fairId],
            {
relativeTo: this.routes
            }
          );
        }

      },

      error: err=>{
        console.log(err)

      }
    })

  }

}

