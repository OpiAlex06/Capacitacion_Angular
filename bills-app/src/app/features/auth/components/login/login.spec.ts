import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { Login } from './login';
import { AuthService } from '../../../../core/auth/auth.service';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /dashboard after successful login', async () => {
    const authService = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);

    vi.spyOn(authService, 'login').mockReturnValue(
      of({ token: 'fake-token', username: 'testuser' })
    );
    const navigateSpy = vi.spyOn(router, 'navigate');

    const compiled = fixture.nativeElement as HTMLElement;
    (compiled.querySelector('#username') as HTMLInputElement).value = 'testuser';
    compiled.querySelector('#username')!.dispatchEvent(new Event('input'));

    (compiled.querySelector('#password') as HTMLInputElement).value = 'password123';
    compiled.querySelector('#password')!.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    (compiled.querySelector('button[type="submit"]') as HTMLButtonElement).click();

    await fixture.whenStable();

    expect(navigateSpy).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should show error message when credentials are incorrect', async () => {
    const authService = TestBed.inject(AuthService);

    vi.spyOn(authService, 'login').mockReturnValue(
      throwError(() => new Error('Unauthorized'))
    );

    const compiled = fixture.nativeElement as HTMLElement;
    (compiled.querySelector('#username') as HTMLInputElement).value = 'wronguser';
    compiled.querySelector('#username')!.dispatchEvent(new Event('input'));

    (compiled.querySelector('#password') as HTMLInputElement).value = 'wrongpass';
    compiled.querySelector('#password')!.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    (compiled.querySelector('button[type="submit"]') as HTMLButtonElement).click();

    await fixture.whenStable();
    fixture.detectChanges();

    const errorAlert = compiled.querySelector('.alert-error');
    expect(errorAlert).not.toBeNull();
    expect(errorAlert!.textContent).toContain('Usuario o contraseña incorrectos');
  });
});
