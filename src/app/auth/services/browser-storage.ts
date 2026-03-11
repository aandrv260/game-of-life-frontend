import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BrowserStorage {
  // If this was a real application, I would also implement an interface to make browser storage mechanism swappable (e.g. localStorage, sessionStorage, etc.). But for this test project, it's more than fine to couple to local storage.
  public getItem(key: string): string | null {
    // For this project I assume only pure strings are stored in local storage to keep it simpler.
    return localStorage.getItem(key);
  }

  public setItem(key: string, value: string): void {
    localStorage.setItem(key, value);
  }
}
