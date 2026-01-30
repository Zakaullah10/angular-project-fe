import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-keyboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './keyboard.html',
  styleUrl: './keyboard.css',
})
export class Keyboard {
  typedText = '';
  isShift = false; // Shift state
  firstRow = ['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '+', 'Backspace'];
  secondRow = ['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'];
  thirdRow = ['Caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'Enter'];
  fourthRow = ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'Shift'];
  fifthRow = ['Ctrl', 'Alt', 'Alt', 'Space', 'Alt', 'Alt', 'Sel', 'Ctrl'];
  // Toggle Shift key
  toggleShift() {
    this.isShift = !this.isShift;
  }

  // Handle key press
  onKeyPress(key: string) {
    if (key === 'Backspace') {
      this.typedText = this.typedText.slice(0, -1);
    } else if (key === 'Space') {
      this.typedText += ' ';
    } else if (key === 'Enter') {
      this.typedText += '\n';
    }else if (key === 'Caps') {
      this.typedText += '\n';
    }  else {
      // If Shift is active, make letter uppercase
      if (this.isShift && key.length === 1 && /[a-zA-Z]/.test(key)) {
        this.typedText += key.toUpperCase();
      } else {
        this.typedText += key.toLowerCase();
      }

      // Optional: Shift turns off after one key press (like real keyboard)
      if (this.isShift) {
        this.isShift = false;
      }
    }

  }
}
