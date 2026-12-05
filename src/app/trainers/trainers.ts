import { Component } from '@angular/core';
import { TRAINERS, TRAINING_CENTERS } from '../mock-data';
import { Trainer, TrainingCenter } from '../training.model';

interface TrainerDisplayItem extends Trainer {
centerName: string;
}

@Component({
selector: 'app-trainers',
standalone: true,
imports: [],
templateUrl: './trainers.html',
styleUrl: './trainers.css'
})
export class Trainers {
searchTerm: string = '';
private trainers: Trainer[] = TRAINERS;
private centers: TrainingCenter[] = TRAINING_CENTERS;

get filteredTrainers(): TrainerDisplayItem[] {
const query = this.searchTerm.trim().toLowerCase();

return this.trainers
.filter((trainer) => {
if (trainer.accreditationStatus !== 'Active') {
return false;
}
const center = this.centers.find((c) => c.id === trainer.trainingCenterId);
if (!center || center.accreditationStatus !== 'Active') {
return false;
}
return trainer.name.toLowerCase().includes(query);
})
.map((trainer) => {
const center = this.centers.find((c) => c.id === trainer.trainingCenterId);
return {
...trainer,
centerName: center ? center.name : ''
};
});
}

onSearchInput(event: Event): void {
const input = event.target as HTMLInputElement;
this.searchTerm = input.value;
}
}
