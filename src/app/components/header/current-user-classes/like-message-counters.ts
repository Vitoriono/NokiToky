import { Injectable } from "@angular/core";
import { LessonsService } from "src/app/services/lessons.service";
import { MessagesService } from "src/app/services/messages.service";

@Injectable()
export class LikeMessageCounter {
  constructor(
    private messagesService: MessagesService,
    private lessonsService: LessonsService,
  ) 
  { }
  messageCounter = this.messagesService
  lessonCounter =  this.lessonsService
}