import { Component, Input } from '@angular/core';
import { ActiveToast, ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-custom-toast',
  imports: [],
  templateUrl: './custom-toast.html',
  styleUrl: './custom-toast.css',
})
export class CustomToast {
  @Input() toast?: ActiveToast<any>;
  @Input() title = '';
  @Input() message = '';

  constructor(private toastr: ToastrService) { }

  onViewDetails() {
    console.log('👉 Exibir detalhes da mensagem:', this.message);
  }

  onClose() {
    if (this.toast) {
      this.toast.toastRef.close()
    }
  }
}
