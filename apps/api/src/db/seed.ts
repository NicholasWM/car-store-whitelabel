import type { Car, Brand } from '@cs/shared';
import { db } from './database.js';

const DEFAULT_BRAND: Omit<Brand, 'id'> = {
  name: 'AutoPrime Motors',
  tagline: 'O seu próximo carro está a um clique de distância.',
  primary_color: '#2563eb',
  phone: '(11) 4002-8922',
  email: 'contato@autoprime.com.br',
  address: 'Av. das Nações, 1250 — São Paulo/SP',
  whatsapp: '(11) 99999-0000',
};

const CARS: Omit<Car, 'id' | 'created_at'>[] = [
  { make: 'Fiat', model: 'Argo Drive 1.3', year: 2022, price: 84900, mileage: 32000, fuel: 'Flex', transmission: 'Manual', color: 'Prata', description: 'Impecável, único dono, revisões em concessionária. Pneus novos e revisado antes da entrega.', image_url: '/images/car-silver.svg', status: 'available' },
  { make: 'Volkswagen', model: 'Golf TSI 250', year: 2023, price: 129900, mileage: 18500, fuel: 'Gasolina', transmission: 'Automática', color: 'Cinza', description: 'Golf TSI 250 com teto solar e central multimídia. Conservação exemplar, único dono.', image_url: '/images/car-gray.svg', status: 'available' },
  { make: 'Toyota', model: 'Corolla XEi 2.0', year: 2021, price: 119800, mileage: 41000, fuel: 'Flex', transmission: 'Automática', color: 'Preto', description: 'Corolla XEi 2.0 com histórico completo de revisões. Motor 2.0 Dynamic Force, interior impecável.', image_url: '/images/car-black.svg', status: 'available' },
  { make: 'Honda', model: 'Civic Touring 1.5 Turbo', year: 2022, price: 149900, mileage: 22000, fuel: 'Gasolina', transmission: 'Automática', color: 'Branco', description: 'Civic Touring 1.5 Turbo com teto panorâmico, ADAS completo e baixa quilometragem.', image_url: '/images/car-white.svg', status: 'available' },
  { make: 'Jeep', model: 'Renegade Longitude T270', year: 2023, price: 138700, mileage: 15800, fuel: 'Flex', transmission: 'Automática', color: 'Verde', description: 'Renegade T270 revisado, pneus novos, prontinho para uso. Reservado por 7 dias.', image_url: '/images/car-green.svg', status: 'reserved' },
  { make: 'Honda', model: 'HR-V EXL', year: 2022, price: 142500, mileage: 26400, fuel: 'Flex', transmission: 'Automática', color: 'Vermelho', description: 'HR-V EXL com central touchscreen, sensor de estacionamento e garantia até 2026.', image_url: '/images/car-red.svg', status: 'available' },
  { make: 'Chevrolet', model: 'Onix LT 1.0 Turbo', year: 2023, price: 79900, mileage: 12300, fuel: 'Flex', transmission: 'Automática', color: 'Azul', description: 'Onix LT 1.0 Turbo, econômico e completo. Perfeito para o dia a dia.', image_url: '/images/car-blue.svg', status: 'available' },
  { make: 'Toyota', model: 'Hilux SRX 4x4 Diesel', year: 2021, price: 189900, mileage: 58200, fuel: 'Diesel', transmission: 'Automática', color: 'Branco', description: 'Hilux SRX 4x4 diesel, cabine dupla, uso leve. Ideal para trabalho e lazer.', image_url: '/images/car-white.svg', status: 'available' },
  { make: 'Hyundai', model: 'HB20 Comfort 1.0', year: 2022, price: 76500, mileage: 29700, fuel: 'Flex', transmission: 'Manual', color: 'Prata', description: 'HB20 Comfort 1.0, econômico, revisado e com IPVA pago.', image_url: '/images/car-silver.svg', status: 'available' },
  { make: 'Audi', model: 'A4 2.0 TFSI', year: 2020, price: 169900, mileage: 64000, fuel: 'Gasolina', transmission: 'Automática', color: 'Preto', description: 'A4 2.0 TFSI com pacote S line e interior em couro. Unidade de referência, já vendida.', image_url: '/images/car-black.svg', status: 'sold' },
];

export function seedIfEmpty(): void {
  const carCount = (db.prepare('SELECT COUNT(*) AS n FROM cars').get() as { n: number }).n;
  if (carCount === 0) {
    const insert = db.prepare(`
      INSERT INTO cars (make, model, year, price, mileage, fuel, transmission, color, description, image_url, status)
      VALUES (@make, @model, @year, @price, @mileage, @fuel, @transmission, @color, @description, @image_url, @status)
    `);
    for (const car of CARS) insert.run(car as unknown as Record<string, string | number>);
  }

  const brandCount = (db.prepare('SELECT COUNT(*) AS n FROM brand').get() as { n: number }).n;
  if (brandCount === 0) {
    db.prepare(`
      INSERT INTO brand (id, name, tagline, primary_color, phone, email, address, whatsapp)
      VALUES (1, @name, @tagline, @primary_color, @phone, @email, @address, @whatsapp)
    `).run(DEFAULT_BRAND as unknown as Record<string, string>);
  }
}
