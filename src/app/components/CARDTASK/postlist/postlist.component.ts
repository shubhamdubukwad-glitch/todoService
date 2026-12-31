import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../MODELS/postInter';
import { PostService } from '../../servise/post.service';
import { SanckbarService } from '../../servise/sanckbar.service';

@Component({
  selector: 'app-postlist',
  templateUrl: './postlist.component.html',
  styleUrls: ['./postlist.component.scss']
})
export class PostlistComponent implements OnInit {
  postArr: Array<Ipost> = []
  @Input() postData!: Array<Ipost>
  constructor(
    private postdataService: PostService,
    private __sanckbar:SanckbarService
  ) { }

  ngOnInit(): void {
    this.postArr = this.postdataService.fetchPost()
  }

  onEditpost(post: Ipost) {
    this.postdataService.editpostsub$.next(post)
  }

  ondeletePost(id:string){
    this.postdataService.deltePost(id)
    this.__sanckbar.showSuccessmsg(`post deleted has been successfully`)
  }
}
