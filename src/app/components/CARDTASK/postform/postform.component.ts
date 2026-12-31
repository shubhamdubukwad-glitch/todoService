import { Component, OnInit } from '@angular/core';
import { PostService } from '../../servise/post.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { title } from 'process';
import { Ipost } from '../../MODELS/postInter';
import { UniqueIdService } from '../../servise/unique-id.service';
import { SanckbarService } from '../../servise/sanckbar.service';

@Component({
  selector: 'app-postform',
  templateUrl: './postform.component.html',
  styleUrls: ['./postform.component.scss']
})
export class PostformComponent implements OnInit {
  editupdateId!: Ipost
  idEditMode: boolean = false
  postForm!: FormGroup

  constructor(
    private __postService: PostService,
    private __uniqueId: UniqueIdService,
    private __snackBar: SanckbarService
  ) { }

  ngOnInit(): void {
    this.postFormCreate()

    //editPost//
    this.__postService.editpostsub$
      .subscribe(post => {
        this.editupdateId = post
        if (this.editupdateId) {
          this.idEditMode = true
          this.postForm.patchValue(this.editupdateId)
        }
      })
  }


  postFormCreate() {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      body: new FormControl(null, [Validators.required])
    })
  }

  onSubmitPost() {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched()
    } else {
      let postObj = {
        ...this.postForm.value,
        id: this.__uniqueId.uniqueId()
      }
      this.__postService.AddPost(postObj)
      this.postForm.reset()
      this.__snackBar.showSuccessmsg(`New Post with id ${postObj.id} is Added has been successfully..!!`)
    }
  }

  onUpdatePost() {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched()
      return
    } else {
      let updateObj:Ipost= {
        ...this.postForm.value,
        id: this.editupdateId.id
      }
      this.__postService.updatePost(updateObj)
      this.postForm.reset()
      this.idEditMode=false
      this.__snackBar.showSuccessmsg(`post updated has been successfully..!!`)
    }
  }
}
