import { Component,Input } from '@angular/core';
import { TestserviceService,WebApiTab } from '../testservice.service';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-detais',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './edit-detais.component.html',
  styleUrl: './edit-detais.component.css'
})

export class EditDetaisComponent {
  @Input() studentData:any={name:'',age:0,mark:0};
    id:number=0;

  constructor(public rest:TestserviceService,private route:ActivatedRoute,private router:Router){ }

  ngOnInit():void{
    var paramId=this.route.snapshot.paramMap.get("id");
    if(paramId!==null&&paramId!==undefined){
      this.id=+paramId;
    }

    this.rest.getWebApiTab(this.id).subscribe((data:{})=>{
        this.studentData=data;
    });
}

updateProduct():void{
  this.rest.updateWebApiTab(this.id,this.studentData).subscribe((result)=>{
    this.router.navigate(['/AllDetails/']);
  },(err)=>{
    console.log(err);
  });
}
}
