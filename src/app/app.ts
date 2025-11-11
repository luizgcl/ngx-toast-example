import { Component, inject, signal } from '@angular/core';
import { ToastService } from './services/toast-service';
import { confetti } from '@tsparticles/confetti';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-toastr');
  protected readonly toastService = inject(ToastService);

  onToast() {
    this.toastService
      .toast('Excluir item', 'Deseja realmente excluir este registro?')
      .onAccept(this.accept)
      .onReject(this.reject);
  }

  accept() {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  }

  reject() {
    const defaults = {
      spread: 360,
      ticks: 100,
      gravity: 0,
      decay: 0.94,
      startVelocity: 30,
    };

    function shoot() {
      confetti({
        ...defaults,
        particleCount: 20,
        scalar: 2.5,
        shapes: ["emoji"],
        shapeOptions: {
          emoji: {
            value: ["⚠️", "⛔"],
          },
        },
      });
    }

    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
  }
}
