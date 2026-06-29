import { Injectable } from '@angular/core';

import { io } from 'socket.io-client';

@Injectable({
  providedIn: 'root',
})
export class SocketService {

  socket = io(
    'http://localhost:3000',
  );

  onReservation(callback: any) {
    this.socket.on(
      'newReservation',
      callback,
    );
  }
}