import { render, screen } from '@testing-library/angular';
import { Button } from './button';

describe('Button', () => {
  it('renders default variant class and button type', async () => {
    await render(Button);
    const buttonElement = screen.getByRole('button') as HTMLButtonElement;

    expect(buttonElement.className).toContain('button');
    expect(buttonElement.className).toContain('button--full');
    expect(buttonElement.type).toBe('button');
  });

  it('renders outline variant class when variant is outline', async () => {
    await render(Button, {
      inputs: { variant: 'outline' },
    });

    const buttonElement = screen.getByRole('button');
    expect(buttonElement.className).toContain('button--outline');
  });

  it('sets disabled and submit type from inputs', async () => {
    await render(Button, {
      inputs: { disabled: true, buttonType: 'submit' },
    });

    const buttonElement = screen.getByRole('button') as HTMLButtonElement;
    expect(buttonElement.disabled).toBe(true);
    expect(buttonElement.type).toBe('submit');
  });

  it('renders the content correctly', async () => {
    // Arrange
    await render('<app-button [disabled]="true">Click me</app-button>', {
      imports: [Button],
    });

    // Assert
    expect(screen.getByRole('button', { name: 'Click me' })).toBeTruthy();
  });
});
