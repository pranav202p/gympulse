import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AnnouncerService } from '../../a11y/announcer.service';
import { ListSkeletonComponent } from './list-skeleton.component';
import { StateMessageComponent } from './state-message.component';

@Component({
  imports: [StateMessageComponent],
  template: `
    <app-state-message heading="No equipment yet"><button>Change gym</button></app-state-message>
    <app-state-message kind="error" heading="Could not load equipment">
      <button>Try again</button>
    </app-state-message>
  `,
})
class HostComponent {}

describe('list states', () => {
  it('announces loading once and hides the placeholder rows', async () => {
    const announce = vi.spyOn(TestBed.inject(AnnouncerService), 'announce');
    const fixture = TestBed.createComponent(ListSkeletonComponent);
    fixture.componentRef.setInput('rows', 3);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(announce).toHaveBeenCalledExactlyOnceWith('Loading');
    expect(element.querySelectorAll('[aria-hidden=true] .row')).toHaveLength(3);
  });

  it('shows a heading and action, and alerts only for errors', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const [empty, error] = Array.from(element.querySelectorAll('.message'));

    expect(empty.querySelector('h2')?.textContent).toBe('No equipment yet');
    expect(empty.querySelector('button')?.textContent).toBe('Change gym');
    expect(empty.hasAttribute('role')).toBe(false);
    expect(error.getAttribute('role')).toBe('alert');
    expect(error.querySelector('button')?.textContent).toBe('Try again');
  });
});
