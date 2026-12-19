import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { StoreProvider } from '../context/StoreContext';
import { CommissionPage } from './CommissionPage';
import { ContactPage } from './ContactPage';
import { toISODate } from '../lib/utils';

function renderAt(path: string, element: React.ReactElement, initialEntry = path) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <StoreProvider>
        <Routes>
          <Route path={path} element={element} />
        </Routes>
      </StoreProvider>
    </MemoryRouter>,
  );
}

const futureMonday = () => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  return toISODate(d);
};

describe('CommissionPage', () => {
  it('validates required fields before preparing a brief', async () => {
    const user = userEvent.setup();
    renderAt('/commission', <CommissionPage />);

    await user.click(screen.getByTestId('brief-submit'));

    expect(await screen.findByText('Please tell us your full name.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address, e.g. name@example.com.')).toBeInTheDocument();
    expect(screen.getByText('Where is the room or project located?')).toBeInTheDocument();
    expect(screen.getByText('Choose the option that fits best.')).toBeInTheDocument();
    expect(screen.getByText('Choose a rough timeline.')).toBeInTheDocument();
    expect(screen.getByText('Choose a budget guide — or “Not sure yet”.')).toBeInTheDocument();
    expect(screen.queryByTestId('brief-success')).not.toBeInTheDocument();
  });

  it('prepares a reference, saves it locally, and offers send options', async () => {
    const user = userEvent.setup();
    renderAt('/commission', <CommissionPage />);

    await user.type(screen.getByLabelText(/Full name/), 'Ada Okonkwo');
    await user.type(screen.getByLabelText(/Email address/), 'ada@example.com');
    await user.type(screen.getByLabelText(/Project location/), 'Ikoyi, Lagos');
    await user.selectOptions(screen.getByLabelText(/What are you commissioning/), 'A single piece');
    await user.selectOptions(screen.getByLabelText(/Ideal timeline/), 'In 3 – 6 months');
    await user.click(screen.getByRole('button', { name: '₦3,000,000 – ₦7,000,000' }));
    await user.type(screen.getByLabelText(/About the room/), 'A walnut dining table for eight.');
    await user.click(screen.getByTestId('brief-submit'));

    const success = await screen.findByTestId('brief-success');
    expect(success).toBeInTheDocument();
    expect(screen.getByTestId('brief-reference').textContent).toMatch(/^IW-\d{8}-[A-Z2-9]{4}$/);

    const mailto = screen.getByTestId('brief-mailto');
    expect(mailto.getAttribute('href')).toContain('mailto:hello@irokowoodworks.ng');
    expect(decodeURIComponent(mailto.getAttribute('href') ?? '')).toContain('A walnut dining table for eight.');

    const stored = JSON.parse(window.localStorage.getItem('iroko.submissions.v1') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].form.email).toBe('ada@example.com');
  });
});

describe('ContactPage', () => {
  it('prepares a message and exposes a mailto handoff', async () => {
    const user = userEvent.setup();
    renderAt('/contact', <ContactPage />);

    await user.type(screen.getByLabelText(/Your name/), 'Tunde Bakare');
    await user.type(screen.getByLabelText(/Email address/), 'tunde@example.com');
    await user.type(screen.getByLabelText(/Your message/), 'Do you deliver dining tables to Abuja?');
    await user.click(screen.getByTestId('message-submit'));

    await screen.findByTestId('message-success');
    expect(screen.getByTestId('message-reference').textContent).toMatch(/^IW-MSG-\d{8}-[A-Z2-9]{4}$/);
    expect(screen.getByTestId('message-mailto').getAttribute('href')).toContain('mailto:hello@irokowoodworks.ng');
  });

  it('books a consultation slot and generates a calendar file', async () => {
    const user = userEvent.setup();
    renderAt('/contact', <ContactPage />, '/contact?mode=consult');

    await user.type(await screen.findByLabelText(/^Full name/), 'Ngozi Eze');
    await user.type(screen.getByLabelText(/^Email address/), 'ngozi@example.com');
    await user.type(screen.getByLabelText(/Phone/), '+234 801 234 5678');

    fireEvent.change(screen.getByLabelText(/Preferred date/), { target: { value: futureMonday() } });
    await user.click(screen.getByRole('button', { name: '14:00' }));
    await user.click(screen.getByTestId('consult-submit'));

    await screen.findByTestId('consult-success');
    expect(screen.getByTestId('booking-reference').textContent).toMatch(/^IW-VIS-\d{8}-[A-Z2-9]{4}$/);

    const ics = screen.getByTestId('booking-ics');
    const createUrl = vi.spyOn(URL, 'createObjectURL');
    await user.click(ics);
    expect(createUrl).toHaveBeenCalledTimes(1);

    const stored = JSON.parse(window.localStorage.getItem('iroko.bookings.v1') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].fields.slot).toBe('14:00');
  });

  it('requires a phone number for phone consultations and rejects Sundays', async () => {
    const user = userEvent.setup();
    renderAt('/contact', <ContactPage />, '/contact?mode=consult');

    await user.type(await screen.findByLabelText(/^Full name/), 'Ngozi Eze');
    await user.type(screen.getByLabelText(/^Email address/), 'ngozi@example.com');
    await user.click(screen.getByRole('button', { name: /Phone call/ }));

    const sunday = new Date();
    sunday.setDate(sunday.getDate() + 14);
    while (sunday.getDay() !== 0) sunday.setDate(sunday.getDate() + 1);
    fireEvent.change(screen.getByLabelText(/Preferred date/), { target: { value: toISODate(sunday) } });
    await user.click(screen.getByTestId('consult-submit'));

    await waitFor(() => {
      expect(screen.getByText('We need a phone number for a phone consultation.')).toBeInTheDocument();
    });
    expect(screen.getByText(/closed on Sundays/)).toBeInTheDocument();
    expect(screen.queryByTestId('consult-success')).not.toBeInTheDocument();
  });
});
