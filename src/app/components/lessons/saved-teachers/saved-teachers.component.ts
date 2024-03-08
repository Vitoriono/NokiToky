import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SavedTeachersItem } from 'src/app/interfaces/lessons.interfaces';
import { LessonsService } from 'src/app/services/lessons.service';

@Component({
  selector: 'app-saved-teachers',
  templateUrl: './saved-teachers.component.html',
  styleUrls: ['./saved-teachers.component.scss']
})
export class SavedTeachersComponent {

  savedTeachers: Array<SavedTeachersItem> | undefined = undefined;
  showModal: boolean[] = [];
  showShadowBg: boolean = false;
  selectedIndex: number = -1;
  
  constructor(
    private lessonService: LessonsService,
    private router: Router
    ) {}

  getAllSaved() {
    this.lessonService.getSavedTeachers().subscribe(savedItems => {
      this.savedTeachers = savedItems.items;
      this.lessonService.savedTeachersCount.set(savedItems.items.length);
      this.showModal = Array(savedItems.items.length).fill(false);
    })
  }  
    
  ngOnInit(): void {
    this.getAllSaved();
  }
  
  findTeachers() {
    this.router.navigate(['teacher-directory']);
  }

  removeFromPreferred(id: number) {
    this.lessonService.deleteSavedTeacher(id).subscribe(() => {
      this.getAllSaved();
    })
  }

  openModalLessonActions(index: number) {
    if (window.innerWidth < 480) {
      this.selectedIndex = this.selectedIndex === index ? -1 : index;
      this.showShadowBg = this.selectedIndex !== -1;
      this.showModal[index] = this.selectedIndex !== -1;
    } else {
      if (this.selectedIndex === -1) {
        this.selectedIndex = index;
        this.showShadowBg = true;
        this.showModal[index] = true;
      } else if (this.selectedIndex === index) {
        this.selectedIndex = -1;
        this.showShadowBg = false;
        this.showModal[index] = false;
      }
    }
  }
  
  closeActionsModal(event: MouseEvent) {
    if (this.selectedIndex !== -1) {
      const modalElement = document.getElementById('modal' + this.selectedIndex);
      if (modalElement && !modalElement.contains(event.target as Node)) {
        this.selectedIndex = -1;
        this.showShadowBg = false;
        this.showModal.forEach((_, i) => (this.showModal[i] = false));
      }
    }
  }
}
