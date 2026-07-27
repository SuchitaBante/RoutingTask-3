import { Component, OnInit } from '@angular/core';
import { Ifairs } from '../../models/Ifairs';
import { FairService } from '../../services/fair.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-fairdetails',
  templateUrl: './fairdetails.component.html',
  styleUrls: ['./fairdetails.component.scss']
})
export class FairdetailsComponent implements OnInit {
fairsObj!:Ifairs
fairId!:string
  constructor(private fairservice:FairService, private routes: ActivatedRoute) { }

  ngOnInit(): void {
    console.log('snapshot params: ', this.routes.snapshot.params);
    this.routes.paramMap.subscribe(res=>{
      this.fairId= res.get('fairsId')!
    console.log(this.fairsObj);
    if(this.fairId){
      this.fairservice.fetchfairsById(this.fairId).subscribe({
next: response=>{
  this.fairsObj= response

    
    
},
error: err=>{
  console.log(err)
}
      })
    }
  })

}
}

  
         