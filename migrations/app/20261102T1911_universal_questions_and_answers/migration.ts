#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/99cb7bedc3d33b2bbbf296713b2aae8a42f7c753faec385c5eace53dc6c4e31e/contract';
import startContract from '../../snapshots/99cb7bedc3d33b2bbbf296713b2aae8a42f7c753faec385c5eace53dc6c4e31e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a1cda3ab3b0485e24f4c3f0e81d0c0392db9710e9247e56cdd6668943b614043/contract';
import endContract from '../../snapshots/a1cda3ab3b0485e24f4c3f0e81d0c0392db9710e9247e56cdd6668943b614043/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
} from '@prisma/orm-postgres/migration';
import postgres from '@prisma/orm-postgres/runtime';

const { sql: db, contract } = postgres<End>({ contractJson: endContract });

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('student'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'Option',
        column: col('matchKey', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Option',
        column: col('mediaUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Option',
        column: col('metadata', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Option',
        column: col('subGroup', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('correctAnswers', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('instruction', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('mediaType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('mediaUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('metadata', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('sourceAuthor', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('sourceText', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Question',
        column: col('type', 'text', {
          notNull: true,
          default: lit('SINGLE_CHOICE'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'QuizAttempt',
        column: col('answer', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Student',
        column: col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'TestAnswer',
        column: col('answer', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'TestAnswer',
        column: col('pointsAwarded', 'int4', {
          notNull: true,
          default: lit(0),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Topic',
        column: col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.dataTransform(contract, 'typechange-Student-grade', {
        check: () => db.public.Student.select('id').where((f, fns) => fns.eq(f.grade, null)).limit(1),
        run: () => db.public.Student.update({ grade: '11-А' }).where((f, fns) => fns.eq(f.grade, null)),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'Student',
        column: 'grade',
        options: {
          qualifiedTargetType: 'text',
          formatTypeExpected: 'text',
          rawTargetTypeForLabel: 'text',
        },
      }),
      this.setDefault({
        schema: 'public',
        table: 'Student',
        column: 'grade',
        defaultSql: "DEFAULT '11-А'",
        operationClass: 'widening',
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Question',
        constraint: 'Question_type_check_d4d3f4f8',
        expression:
          "\"type\" IN ('SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'MATCHING', 'SEQUENCE', 'TEXT_INPUT', 'NUMERIC_INPUT', 'NUMBER_COMBINATION', 'SOURCE_ANALYSIS', 'IMAGE_BASED', 'COMPLEX')",
      }),
      this.addUnique({
        schema: 'public',
        table: 'Student',
        constraint: 'Student_userId_key',
        columns: ['userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Question',
        index: 'Question_type_idx_b6b604ea',
        columns: ['type'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Student',
        foreignKey: {
          name: 'Student_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
