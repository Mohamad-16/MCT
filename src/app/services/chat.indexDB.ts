import Dexie from 'dexie';
import { Message } from './chat.service';

const deleteMsg = {
    text: "This message is deleted", hasImage: false,
    hasVideo: false,
    isDeleted: true
}

export class ChatDatabase extends Dexie {
    public Messages: Dexie.Table<Message, string>; // id is number in this case
    public constructor() {
        super('ChatDatabase');
        this.version(1).stores({
            Messages: 'id,teamJID'
        });
        this.Messages = this.table('Messages');
    }
    async addMessage(message: Message) {
        return this.Messages.add(message)
    }
    async getMessages(key,value) {
        return  this.Messages.where(key).equals(value).toArray();
    }
    async updateMessage(id, msg) {
        return this.Messages.update(id, msg);
    }
    async deleteMessage(id:string|string[]) {
     
        if(typeof id =="object"){
            let promise = []
           for(let i of id){
            promise.push(this.Messages.update(i,deleteMsg))
           }
         return Promise.all(promise)
        }else{
            return this.Messages.update(id,deleteMsg);
        }
        
    }
    async deleteAll() {
        return this.Messages.clear();
    }
}
