import { Injectable } from '@angular/core';
import { IndividualConfig, ToastrService } from 'ngx-toastr';
import { CustomToast } from '../components/custom-toast/custom-toast';

type ToastAction = () => void;

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private toastr: ToastrService) { }

  toast(title: string, message: string) {
    const config: Partial<IndividualConfig> = {
      toastComponent: CustomToast,
      disableTimeOut: true,
      tapToDismiss: false,
      closeButton: false,
      positionClass: 'toast-bottom-right',
    };

    const toastRef = this.toastr.show('', '', config);
    const instance = toastRef.toastRef.componentInstance as CustomToast;

    instance.toast = toastRef;
    instance.title = title;
    instance.message = message;

    const api = {
      onAccept: (callback: ToastAction) => {
        instance.accept.subscribe(() => callback());
        return api;
      },
      onReject: (callback: ToastAction) => {
        instance.reject.subscribe(() => callback());
        return api;
      },
    };

    return api;
  }
}
