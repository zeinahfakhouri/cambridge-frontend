import { Component } from '@angular/core';
import { TRAINING_CENTERS } from '../mock-data';
import { TrainingCenter } from '../training.model';

@Component({
selector: 'app-training-centers',
standalone: true,
imports: [],
templateUrl: './training-centers.html',
styleUrl: './training-centers.css'
})
export class TrainingCenters {
searchTerm: string = '';
private centers: TrainingCenter[] = TRAINING_CENTERS;

get filteredCenters(): TrainingCenter[] {
const query = this.searchTerm.trim().toLowerCase();

return this.centers.filter((center) => {
const isActive = center.accreditationStatus === 'Active';
const matchesName = center.name.toLowerCase().includes(query);
return isActive && matchesName;
});
}

onSearchInput(event: Event): void {
const input = event.target as HTMLInputElement;
this.searchTerm = input.value;
}
}
