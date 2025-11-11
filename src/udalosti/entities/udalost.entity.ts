// src/udalosti/entities/udalost.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, Index } from 'typeorm';
// Importujeme druhou entitu, abychom je propojili
import { Pojistka } from '../../pojistky/entities/pojistka.entity';

@Entity() // Říká TypeORM, že toto je tabulka v databázi
export class Udalost {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column({ length: 50 })
  cislo_udalosti: string;

  // Vazba: Mnoho událostí patří k jedné pojistce
  @ManyToOne(() => Pojistka, pojistka => pojistka.udalosti)
  pojistka: Pojistka;

  @Column('text')
  popis: string;

  @Column('date')
  datum_vzniku: Date;

  @Column('date', { default: () => 'CURRENT_TIMESTAMP' }) // Opraveno na CURRENT_TIMESTAMP
  datum_nahlaseni: Date;

  @Column({ length: 255, nullable: true })
  misto: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  odhad_skoda: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  vyplacena_castka: number;

  @Column({ nullable: true })
  likvidator_id: number;

  @Column({ length: 20, default: 'nahlaseno' })
  stav: string; // 'nahlaseno', 'v reseni', 'vyrizeno', 'zamitnuto'

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}