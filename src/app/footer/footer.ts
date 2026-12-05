import { Component } from '@angular/core';

@Component({
selector: 'app-footer',
standalone: true,
imports: [],
styleUrl: './footer.css',
templateUrl: './footer.html',
})
export class Footer {
currentYear: number = new Date().getFullYear();
}
