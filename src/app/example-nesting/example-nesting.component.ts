import { Component, QueryList, ViewChildren } from '@angular/core';
import { ChildComponent } from './child/child.component';

@Component({
  selector: 'app-example-nesting',
  templateUrl: './example-nesting.component.html',
  styleUrls: ['./example-nesting.component.scss']
})
export class ExampleNestingComponent {
  randomCount!: Array<number>;

  @ViewChildren(ChildComponent) components!: QueryList<ChildComponent>

  count: number = 1;
  
  addElement(){
    ++this.count;
    this.randomCount = new Array(this.count);
    localStorage.setItem('component', JSON.stringify(this.components.toArray()));
  }
  
  constructor() {
    this.randomCount = new Array(this.count);
  }

  ngAfterViewInit(){
    let component: ChildComponent[] = this.components.toArray();
  }
}
