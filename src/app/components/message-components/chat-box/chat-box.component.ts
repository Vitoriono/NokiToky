import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IMessage } from 'src/app/interfaces/message.interfaces';

const SENT = [
  {
    incoming: false,
    message: 'Hello! I want to learn English.',
    time: '05:50',
  },
  { incoming: false, message: 'Can I speak with you?', time: '05:51' },
  { incoming: true, message: 'Hello!Yes!', time: '06:15' },
  { incoming: false, message: 'How much?', time: '06:21' },
  {
    incoming: true,
    message: `Lorem ipsum dolor sit amet consectetur. 
              Tempor sem congue donec eleifend. 
              Faucibus porta in tellus est enim. A massa 
              molestie non maecenas erat. Facilisis etiam 
              id molestie tellus.`,
    time: '06:30',
  },
];

@Component({
  selector: 'app-chat-box',
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
})
export class ChatBoxComponent {
  messages: Array<IMessage> = SENT;
  form!: FormGroup;

  ngOnInit(): void {
    this.getForm();
  }

  getForm(): void {
    this.form = new FormGroup({
      message: new FormControl(null, Validators.required),
    });
  }

  onSubmit(form: FormGroup): void {
    console.log(form.value);
  }
}
