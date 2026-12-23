import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AnnouncerService } from '../../shared/a11y/announcer.service';
import { ShellComponent } from './shell.component';

describe('ShellComponent', () => {
  async function render() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ShellComponent);
    document.body.append(fixture.nativeElement as HTMLElement);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('has one header and one main region', async () => {
    const element = await render();

    expect(element.querySelectorAll('header')).toHaveLength(1);
    expect(element.querySelectorAll('main')).toHaveLength(1);
  });

  it('speaks announcements through a region that is always present', async () => {
    const element = await render();
    const region = element.querySelector('[role=status]');
    expect(region?.textContent).toBe('');

    TestBed.inject(AnnouncerService).announce('Loading');
    await vi.waitFor(() => expect(region?.textContent).toBe('Loading'));
  });

  it('moves focus to the content from the skip link, which comes first', async () => {
    const element = await render();
    const firstLink = element.querySelector('a');
    expect(firstLink?.textContent).toBe('Skip to content');

    firstLink?.click();
    expect(document.activeElement).toBe(element.querySelector('main'));
  });
});
