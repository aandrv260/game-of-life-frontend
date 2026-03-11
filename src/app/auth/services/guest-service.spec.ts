import { createGuest } from './../../../test-utils/guest';
import { TestBed } from '@angular/core/testing';
import { of, firstValueFrom } from 'rxjs';
import { vi } from 'vitest';
import { GuestApiClient } from '../api-clients/guest-api-client';
import { Guest } from '../models/Guest';
import { BrowserStorage } from './browser-storage';
import { GuestService } from './guest-service';

interface BrowserStorageMock {
  getItem: ReturnType<typeof vi.fn>;
  setItem: ReturnType<typeof vi.fn>;
}

interface GuestApiClientMock {
  registerGuest: ReturnType<typeof vi.fn>;
  getGuestData: ReturnType<typeof vi.fn>;
  saveSettings: ReturnType<typeof vi.fn>;
}

describe('GuestService', () => {
  let service: GuestService;
  let guestApiClientMock: GuestApiClientMock;
  let browserStorageMock: BrowserStorageMock;

  beforeEach(() => {
    // Prevent global mock history from being polluted by tests and rest all mock objects before each test.
    guestApiClientMock = {
      registerGuest: vi.fn(),
      getGuestData: vi.fn(),
      saveSettings: vi.fn(),
    };

    browserStorageMock = {
      getItem: vi.fn(),
      setItem: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        GuestService,
        { provide: GuestApiClient, useValue: guestApiClientMock },
        { provide: BrowserStorage, useValue: browserStorageMock },
      ],
    });

    service = TestBed.inject(GuestService);
  });

  test('init() registers a guest correctly when local storage ID is missing', async () => {
    // Arrange
    const newGuest = createGuest('registered-guest');

    browserStorageMock.getItem.mockReturnValue(null);
    guestApiClientMock.registerGuest.mockReturnValue(of(newGuest));

    // Act
    const result = await firstValueFrom(service.init());

    // Assert
    expect(browserStorageMock.getItem).toHaveBeenCalledWith('guestID');
    expect(guestApiClientMock.registerGuest).toHaveBeenCalledTimes(1);
    expect(guestApiClientMock.getGuestData).not.toHaveBeenCalled();
    expect(browserStorageMock.setItem).toHaveBeenCalledWith('guestID', 'registered-guest');
    expect(service.guest()).toEqual(newGuest);
    expect(result).toEqual(newGuest);
  });

  test('init() loads guest data correctly when local storage ID exists', async () => {
    // Arrange
    const storedGuestId = 'stored-guest-id';
    const existingGuest = createGuest(storedGuestId);

    browserStorageMock.getItem.mockReturnValue(storedGuestId);
    guestApiClientMock.getGuestData.mockReturnValue(of(existingGuest));

    // Act
    const result = await firstValueFrom(service.init());

    // Assert
    expect(browserStorageMock.getItem).toHaveBeenCalledWith('guestID');
    expect(guestApiClientMock.getGuestData).toHaveBeenCalledWith(storedGuestId);
    expect(guestApiClientMock.registerGuest).not.toHaveBeenCalled();
    expect(browserStorageMock.setItem).toHaveBeenCalledWith('guestID', storedGuestId);
    expect(service.guest()).toEqual(existingGuest);
    expect(result).toEqual(existingGuest);
  });

  test('setSettings() emits error correctly when guest is not initialized', async () => {
    // Arrange
    const payload = { settings: { rows: 10, cols: 10, speed: 100 } };
    const setSettings = () => firstValueFrom(service.setSettings(payload.settings));

    // Assert
    await expect(setSettings()).rejects.toThrowError(
      'Guest does not exist! Cannot update settings!',
    );
  });

  test('setSettings() saves settings and updates guest state correctly', async () => {
    // Arrange
    const initialGuest = createGuest('guest-with-settings');
    const updatedGuest: Guest = {
      ...initialGuest,
      settings: {
        rows: 40,
        cols: 50,
        speed: 75,
      },
    };

    browserStorageMock.getItem.mockReturnValue(initialGuest.id);
    guestApiClientMock.getGuestData.mockReturnValue(of(initialGuest));
    guestApiClientMock.saveSettings.mockReturnValue(of(updatedGuest));

    await firstValueFrom(service.init());

    // Act
    const result = await firstValueFrom(service.setSettings(updatedGuest.settings));

    // Assert
    expect(guestApiClientMock.saveSettings).toHaveBeenCalledExactlyOnceWith(
      initialGuest.id,
      updatedGuest.settings,
    );

    expect(service.guest()).toEqual(updatedGuest);
    expect(result).toEqual(updatedGuest);
  });
});
