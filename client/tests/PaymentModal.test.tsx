import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PaymentModal } from '../src/components/PaymentModal';
import { rellenarTarjeta, TARJETA_RECHAZADA } from './helpers/tarjeta';

function abrir(onPay = vi.fn(), onClose = vi.fn()) {
  render(<PaymentModal open concept="Donación" amount="20.00" processing={false} onPay={onPay} onClose={onClose} />);
  return { onPay, onClose, dialogo: screen.getByRole('dialog', { name: 'Pago con tarjeta' }) };
}

describe('CU-05, CU-13, CU-14 Ventana de pago simulado con tarjeta', () => {
  it('pide la tarjeta y avisa de que no se escriba una real (sin el aviso de «pago simulado»)', () => {
    const { dialogo } = abrir();
    for (const etiqueta of ['Titular de la tarjeta', 'Número de tarjeta', 'Caducidad (MM/AA)', 'CVC']) {
      expect(within(dialogo).getByLabelText(etiqueta)).toBeInTheDocument();
    }
    expect(within(dialogo).queryByText(/Pago simulado/)).not.toBeInTheDocument();
    expect(
      within(dialogo).getByText(
        'No escribas los datos de una tarjeta real. Se comprueba solo su formato y no se envían ni se guardan.',
      ),
    ).toBeInTheDocument();
    expect(within(dialogo).getByLabelText('Número de tarjeta')).toHaveAttribute('autocomplete', 'off');
    expect(
      within(dialogo).getByText(
        'Puedes usar la tarjeta de prueba 4242 4242 4242 4242 (o cualquier otra con buen formato), con cualquier caducidad futura y cualquier CVC. La tarjeta 4000 0000 0000 0002 simula un pago rechazado.',
      ),
    ).toBeInTheDocument();
  });

  it('tiene los botones «Realizar pago» y «Cancelar», sin botones de «Simular pago»', () => {
    const { dialogo } = abrir();
    expect(within(dialogo).getByRole('button', { name: 'Realizar pago' })).toBeInTheDocument();
    expect(within(dialogo).getByRole('button', { name: 'Cancelar' })).toBeInTheDocument();
    expect(within(dialogo).queryByRole('button', { name: /Simular/ })).not.toBeInTheDocument();
  });

  it('«Cancelar» cierra la ventana sin pagar ni comprobar la tarjeta', async () => {
    const { onPay, onClose, dialogo } = abrir();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cancelar' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onPay).not.toHaveBeenCalled();
    expect(within(dialogo).queryByText('Escribe el nombre del titular.')).not.toBeInTheDocument();
  });

  it('sin la tarjeta o con datos mal formados no paga y señala cada campo', async () => {
    const { onPay, dialogo } = abrir();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Realizar pago' }));
    expect(await within(dialogo).findByText('Escribe el nombre del titular.')).toBeInTheDocument();
    expect(within(dialogo).getByText('El número de tarjeta no es válido.')).toBeInTheDocument();
    expect(within(dialogo).getByText('Escribe la caducidad como MM/AA.')).toBeInTheDocument();
    expect(within(dialogo).getByText('El CVC tiene 3 o 4 dígitos.')).toBeInTheDocument();
    expect(onPay).not.toHaveBeenCalled();

    await rellenarTarjeta({ number: '4242 4242 4242 4241', expiry: '01/20' });
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Realizar pago' }));
    expect(await within(dialogo).findByText('La tarjeta está caducada.')).toBeInTheDocument();
    expect(within(dialogo).getByText('El número de tarjeta no es válido.')).toBeInTheDocument();
    expect(onPay).not.toHaveBeenCalled();
  });

  it('con la tarjeta de prueba 4242 4242 4242 4242 el pago sale bien, sin pasar los datos de la tarjeta', async () => {
    const { onPay, dialogo } = abrir();
    await rellenarTarjeta();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Realizar pago' }));
    expect(onPay).toHaveBeenCalledTimes(1);
    expect(onPay.mock.calls[0]).toEqual(['success']);
  });

  it('cualquier otra tarjeta con buen formato también se acepta', async () => {
    const { onPay, dialogo } = abrir();
    await rellenarTarjeta({ number: '5555 5555 5555 4444' });
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Realizar pago' }));
    expect(onPay.mock.calls[0]).toEqual(['success']);
  });

  it('con la tarjeta 4000 0000 0000 0002 el pago se rechaza', async () => {
    const { onPay, dialogo } = abrir();
    await rellenarTarjeta(TARJETA_RECHAZADA);
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Realizar pago' }));
    expect(onPay).toHaveBeenCalledTimes(1);
    expect(onPay.mock.calls[0]).toEqual(['failure']);
  });
});
