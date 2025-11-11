import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CustomToast } from './components/custom-toast/custom-toast';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-toastr');
  protected readonly toastService = inject(ToastrService);

  onToast() {
    const title = 'Sucesso';
    const message = 'Show de bola! é isso aí';

    const toastRef = this.toastService.show(message, title, {
      toastComponent: CustomToast,
      closeButton: false,
      enableHtml: true,
      positionClass: 'toast-bottom-right',
      tapToDismiss: false,
    })
    const instance = toastRef.toastRef.componentInstance as CustomToast;

    instance.toast = toastRef;
    instance.title = title;
    instance.message = message;
  }
}
