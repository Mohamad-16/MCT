import { Component, Inject, OnInit } from '@angular/core';
import { MdDialogRef, MD_DIALOG_DATA } from '@angular/material';
import { SettingService } from 'app/services/settingService';
import { getImageUrl, getName } from '../shared/utilities/utils'

export interface DialogData {
    feedId?: string
    commentId?: string
    type?: "feed" | "comment"
}
@Component({
    selector: 'app-view-likes-dialogue',
    templateUrl: './view-likes-dialogue.component.html',
    styleUrls: ['./view-likes-dialogue.component.scss']
})
export class ViewLikesDialogueComponent implements OnInit {
    apiLoader = false
    reactions = []
    getImageUrl = getImageUrl
    getName = getName
    loginUser
    constructor(
        @Inject(MD_DIALOG_DATA) public data: DialogData,
        private settingService: SettingService,
        public dialogRef: MdDialogRef<ViewLikesDialogueComponent>) {
        this.loginUser = JSON.parse(localStorage.getItem('profile'));
    }

    ngOnInit() {
        console.log(this.data)
        this.getReactions()
    }
    getReactions() {
        console.log("calling api")
        this.apiLoader = true;
        this.settingService.getReactions(this.data.feedId, this.data.commentId).subscribe(
            data => {
                this.reactions = data.result.data.map(reaction => {
                    if (reaction.user._id == this.loginUser.id) {
                        reaction.user.profilePicId = localStorage.getItem('clubImage')
                    }
                    return reaction
                });
                this.apiLoader = false;
            },
            err => {
                this.apiLoader = false;
            }
        )
    }

    close() {
        this.dialogRef.close();
    }

}
