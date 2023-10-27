export class lessonItem {
    name: string;
    date: string;
    time: string;
    photo: string;
    flagIcon: string;
  
    constructor(name: string, date: string, time: string, photo: string, flagIcon: string) {
      this.name = name;
      this.date = date;
      this.time = time;
      this.photo = photo;
      this.flagIcon = flagIcon;
    }
}