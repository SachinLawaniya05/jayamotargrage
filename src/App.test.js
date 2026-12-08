import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Banner from './Pages/Home/Banner/Banner';
import BookingSteps from './Pages/Home/Home/BookingSteps';
import ServiceHighlights from './Pages/Home/Home/ServiceHighlights';

test('shows the garage booking call to action', () => {
  render(
    <MemoryRouter>
      <Banner />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /better care for every journey/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /book an appointment/i })).toHaveAttribute('href', '/booking');
});

test('explains the booking steps and links to the booking form', () => {
  render(
    <MemoryRouter>
      <BookingSteps />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /car care, made simple/i })).toBeInTheDocument();
  expect(screen.getByRole('list').children).toHaveLength(3);
  expect(screen.getByRole('link', { name: /start a booking/i })).toHaveAttribute('href', '/booking');
});

test('shows service categories with links to the booking form', () => {
  render(
    <MemoryRouter>
      <ServiceHighlights />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /the right care for your car/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /everyday car care/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /book everyday car care/i })).toHaveAttribute('href', '/booking');
});
