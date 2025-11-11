import { Component, EventEmitter, Input, Output } from '@angular/core';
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

  @Output() accept = new EventEmitter<void>();
  @Output() reject = new EventEmitter<void>();

  onAccept() {
    this.accept.emit();
    this.close();
  }

  onReject() {
    this.reject.emit();
    this.close();
  }

  private close() {
    if (this.toast) {
      this.toast.toastRef.close();
    }
  }
}
