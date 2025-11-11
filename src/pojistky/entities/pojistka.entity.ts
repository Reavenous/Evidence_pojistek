// src/pojistky/entities/pojistka.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, Index } from 'typeorm';
// Importujeme druhou entitu, abychom je propojili
import { Udalost } from '../../udalosti/entities/udalost.entity';

@Entity() // Říká TypeORM, že toto je tabulka v databázi
export class Pojistka {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column({ length: 50 })
  cislo_pojistky: string;

  @Column({ length: 50 })
  typ: string; // 'auto', 'dům', 'život'

  @Column({ length: 100 })
  pojistnik_jmeno: string;

  @Column({ length: 100 })
  pojistnik_prijmeni: string;

  @Column({ length: 100, nullable: true })
  pojistnik_email: string;

  @Column({ length: 15, nullable: true })
  pojistnik_rc: string; // Nebo IČO

  @Column({ length: 255, nullable: true })
  pojistnik_adresa: string;

  @Column({ length: 255 })
  predmet: string; // Co je pojištěno

  @Column('date')
  datum_od: Date;

  @Column('date')
  datum_do: Date;

  @Column('decimal', { precision: 12, scale: 2 })
  castka: number; // Pojistná částka

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  spoluucast: number;

  @Column({ length: 20, default: 'rocni' })
  frekvence_platby: string; // 'mesicni', 'ctvrtletni', 'rocni'

  @Column({ length: 20, default: 'aktivni' })
  stav: string; // 'aktivni', 'ukončena', 'nezaplacena'

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // Vazba: Jedna pojistka může mít mnoho událostí
  @OneToMany(() => Udalost, udalost => udalost.pojistka)
  udalosti: Udalost[];
}