export class changeProgressAxis {
  PROGRESS = [
    'first_filled',
    'second_empty',
    'third_empty',
    'fourth_empty',
    'fifth_empty',
    'sixth_empty',
  ];

  copyProgress = [...this.PROGRESS];

  secondStep() {
    this.copyProgress.splice(1, 1, 'second_filled');
    return this.copyProgress;
  }

  thirdStep() {
    this.copyProgress.splice(2, 1, 'third_filled');
    return this.copyProgress;
  }

  fourthStep() {
    this.copyProgress.splice(3, 1, 'fourth_filled');
    return this.copyProgress;
  }

  fifthStep() {
    this.copyProgress.splice(4, 1, 'fifth_filled');
    return this.copyProgress;
  }

  sixthhStep() {
    this.copyProgress.splice(5, 1, 'sixth_filled');
    return this.copyProgress;
  }
}
