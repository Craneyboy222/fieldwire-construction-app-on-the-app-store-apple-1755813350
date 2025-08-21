import { EventEmitter } from 'events';

const eventEmitter = new EventEmitter();

export function emitEvent(eventName: string, data: any): void {
  eventEmitter.emit(eventName, data);
}

export function subscribeEvent(eventName: string, callback: (data: any) => void): void {
  eventEmitter.on(eventName, callback);
}

// Add more event utilities as needed