import { Component, OnInit } from '@angular/core';
import { PostService } from '../../servise/post.service';
import { Ipost } from '../../MODELS/postInter';

@Component({
  selector: 'app-postdashbord',
  templateUrl: './postdashbord.component.html',
  styleUrls: ['./postdashbord.component.scss']
})
export class PostdashbordComponent implements OnInit {
 postArr:Array<Ipost>=[]
  constructor(
    private postDataService : PostService
  ) { }

  ngOnInit(): void {
    this.postArr=this.postDataService.fetchPost()
  }

}
