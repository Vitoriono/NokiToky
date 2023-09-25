import { Component } from '@angular/core';

interface Faq {
  question: string;
  answer: string;
  showAnswer: boolean;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss'],
})
export class FaqComponent {

  faqList: Faq[] = [
    { question: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet.', answer: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet. A cum duis sed euismod. Vel mauris arcu magna consectetur nisi elementum ullamcorper.', showAnswer: false },
    { question: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet.', answer: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet. A cum duis sed euismod. Vel mauris arcu magna consectetur nisi elementum ullamcorper.', showAnswer: false },
    { question: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet.', answer: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet. A cum duis sed euismod. Vel mauris arcu magna consectetur nisi elementum ullamcorper.', showAnswer: false },
    { question: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet.', answer: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet. A cum duis sed euismod. Vel mauris arcu magna consectetur nisi elementum ullamcorper.', showAnswer: false },
    { question: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet.', answer: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet. A cum duis sed euismod. Vel mauris arcu magna consectetur nisi elementum ullamcorper.', showAnswer: false },
    { question: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet.', answer: 'Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum amet. A cum duis sed euismod. Vel mauris arcu magna consectetur nisi elementum ullamcorper.', showAnswer: false }
  ];

  toggleAnswer(faq: Faq) {
    faq.showAnswer = !faq.showAnswer;
  }
}
