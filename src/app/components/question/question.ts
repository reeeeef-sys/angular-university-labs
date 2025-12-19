import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface QuestionData {
  text: string;
  options: string[];
  correctAnswer: string;
}

@Component({
  selector: 'app-question',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './question.html',
  styleUrl: './question.css'
})
export class QuestionComponent {
  @Input() question!: QuestionData;
  
  @Output() answerSelected = new EventEmitter<string>();

  selectedOption: string | null = null;
  isAnswerShown: boolean = false;

  selectOption(option: string) {
    this.selectedOption = option;
    this.answerSelected.emit(option); 
    this.isAnswerShown = false; 
  }

  showAnswer() {
    this.isAnswerShown = true;
  }
}