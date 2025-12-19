import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuestionComponent, QuestionData } from '../question/question';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, QuestionComponent], 
  templateUrl: './quiz.html',
  styleUrl: './quiz.css'
})
export class QuizComponent {
  currentQuestion: QuestionData = {
    text: 'Який декоратор використовується для передачі даних у дочірній компонент?',
    options: ['@Output', '@Input', '@ViewChild', '@Component'],
    correctAnswer: '@Input'
  };

  @ViewChild(QuestionComponent) questionComponent!: QuestionComponent;

  checkAnswer() {
    this.questionComponent.showAnswer(); 
  }
}