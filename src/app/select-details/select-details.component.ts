import { Component } from '@angular/core';
import { TestserviceService,WebApiTab } from '../testservice.service';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-select-details',
  imports: [CommonModule,RouterModule],
  templateUrl: './select-details.component.html',
  styleUrl: './select-details.component.css'
})

export class SelectDetailsComponent {
  student:WebApiTab|undefined;
  id:number=0;

  constructor(public rest:TestserviceService,private route:ActivatedRoute,private router:Router){}

  ngOnInit():void{
    var paramId=this.route.snapshot.paramMap.get("id");
    if(paramId!==null&&paramId!==undefined){
      this.id=+paramId;
    }

    this.rest.getWebApiTab(this.id).subscribe(
      (data:WebApiTab)=>this.student={...data}
    );
  }
}
