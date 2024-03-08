import { Injectable } from '@angular/core';
import { ScheduleItem } from '../interfaces/teacher.interfaces';

@Injectable({
  providedIn: 'root'
})
export class DateService {
  constructor() { }

  secondsPerDay: number = 8.64 * Math.pow(10, 7);

  getAftreOrBeforeUTC (quantityDays: number, WhenDay: string, endWeekUTC?: Date) {
    if(WhenDay == 'After'){
      return endWeekUTC 
        ? new Date((endWeekUTC as any) - (this.secondsPerDay * -(quantityDays)))
        : new Date((new Date() as any) - (this.secondsPerDay * -(quantityDays)))
    } else {
      return endWeekUTC 
        ? new Date((endWeekUTC as any) - (this.secondsPerDay * (quantityDays))) 
        : new Date((new Date() as any) - (this.secondsPerDay * (quantityDays)));
    }
  }

  scheduleList (quantityDays: number, WhenDay: string, outPutArray: ScheduleItem [], endWeekUTC?: Date) {
    for(let i=0; WhenDay == 'After' 
                  ? (i<= quantityDays) 
                  : (i<= quantityDays && quantityDays !== 0); 
                  quantityDays--
    ){
      if(WhenDay == 'After' ){
          outPutArray.push({
            timeSlots: [],
            date: this.getAftreOrBeforeUTC(quantityDays, WhenDay)
              .toJSON().slice(0, 10), 
          }) 
      } else {
        if(endWeekUTC){
            outPutArray.push({
              timeSlots: [],
              date: this.getAftreOrBeforeUTC(quantityDays, WhenDay, endWeekUTC)
                .toJSON().slice(0, 10), 
            }) 
        } else {
          quantityDays == 0
            ? outPutArray.push({
                timeSlots: [],
                date: this.getAftreOrBeforeUTC(quantityDays, WhenDay)
                  .toJSON().slice(0, 10)
              })
            : outPutArray.push({
              timeSlots: [],
              pastDay: true, 
              date: this.getAftreOrBeforeUTC(quantityDays, WhenDay)
                .toJSON().slice(0, 10), 
            })
        }
      }
    }
    return outPutArray
  }
}
