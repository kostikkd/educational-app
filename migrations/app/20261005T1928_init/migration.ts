#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/99cb7bedc3d33b2bbbf296713b2aae8a42f7c753faec385c5eace53dc6c4e31e/contract';
import endContract from '../../snapshots/99cb7bedc3d33b2bbbf296713b2aae8a42f7c753faec385c5eace53dc6c4e31e/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Badge',
        columns: [
          col('criteria', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('icon', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Option',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isCorrect', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('order', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('questionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('text', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Question',
        columns: [
          col('difficulty', 'text', {
            notNull: true,
            default: lit('MEDIUM'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('explanation', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isTestItem', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('order', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('points', 'int4', {
            notNull: true,
            default: lit(10),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('text', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('topicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Question_difficulty_check_244bf003',
            "\"difficulty\" IN ('EASY', 'MEDIUM', 'HARD')",
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'QuizAttempt',
        columns: [
          col('attemptNumber', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isCorrect', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('pointsEarned', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('questionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('selectedOptionId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('studentId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('timeSpentMs', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Student',
        columns: [
          col('bestStreak', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('code', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('currentStreak', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('grade', 'int4', {
            notNull: true,
            default: lit(10),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('group', 'text', {
            notNull: true,
            default: lit('EXPERIMENTAL'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('level', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('totalPoints', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Student_group_check_b55269eb',
            "\"group\" IN ('EXPERIMENTAL', 'CONTROL')",
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'StudentBadge',
        columns: [
          col('badgeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('earnedAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('studentId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'StudySession',
        columns: [
          col('endedAt', 'timestamptz', { codecRef: { codecId: 'pg/timestamptz-temporal@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('questionsAnswered', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('startedAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('studentId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TestAnswer',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isCorrect', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('questionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('selectedOptionId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('testResultId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TestResult',
        columns: [
          col('completedAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('durationMs', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('maxScore', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('score', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('studentId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'TestResult_type_check_77fc3a4a',
            "\"type\" IN ('PRE_TEST', 'POST_TEST')",
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Topic',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('order', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Student',
        constraint: 'Student_code_key',
        columns: ['code'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'StudentBadge',
        constraint: 'StudentBadge_studentId_badgeId_key',
        columns: ['studentId', 'badgeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Option',
        index: 'Option_questionId_idx_fdb42076',
        columns: ['questionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Question',
        index: 'Question_topicId_idx_6f05808f',
        columns: ['topicId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'QuizAttempt',
        index: 'QuizAttempt_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'QuizAttempt',
        index: 'QuizAttempt_questionId_idx_fdb42076',
        columns: ['questionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'QuizAttempt',
        index: 'QuizAttempt_selectedOptionId_idx_945b4851',
        columns: ['selectedOptionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'QuizAttempt',
        index: 'QuizAttempt_studentId_idx_bf255322',
        columns: ['studentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Student',
        index: 'Student_group_idx_c7ec2205',
        columns: ['group'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'StudentBadge',
        index: 'StudentBadge_badgeId_idx_e78e6f52',
        columns: ['badgeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'StudentBadge',
        index: 'StudentBadge_studentId_idx_bf255322',
        columns: ['studentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'StudySession',
        index: 'StudySession_studentId_idx_bf255322',
        columns: ['studentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TestAnswer',
        index: 'TestAnswer_questionId_idx_fdb42076',
        columns: ['questionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TestAnswer',
        index: 'TestAnswer_selectedOptionId_idx_945b4851',
        columns: ['selectedOptionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TestAnswer',
        index: 'TestAnswer_testResultId_idx_5830e6b6',
        columns: ['testResultId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TestResult',
        index: 'TestResult_studentId_idx_bf255322',
        columns: ['studentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TestResult',
        index: 'TestResult_type_idx_b6b604ea',
        columns: ['type'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Topic',
        index: 'Topic_order_idx_0202ea31',
        columns: ['order'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Option',
        foreignKey: {
          name: 'Option_questionId_fkey',
          columns: ['questionId'],
          references: { schema: 'public', table: 'Question', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Question',
        foreignKey: {
          name: 'Question_topicId_fkey',
          columns: ['topicId'],
          references: { schema: 'public', table: 'Topic', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'QuizAttempt',
        foreignKey: {
          name: 'QuizAttempt_studentId_fkey',
          columns: ['studentId'],
          references: { schema: 'public', table: 'Student', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'QuizAttempt',
        foreignKey: {
          name: 'QuizAttempt_questionId_fkey',
          columns: ['questionId'],
          references: { schema: 'public', table: 'Question', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'QuizAttempt',
        foreignKey: {
          name: 'QuizAttempt_selectedOptionId_fkey',
          columns: ['selectedOptionId'],
          references: { schema: 'public', table: 'Option', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'StudentBadge',
        foreignKey: {
          name: 'StudentBadge_studentId_fkey',
          columns: ['studentId'],
          references: { schema: 'public', table: 'Student', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'StudentBadge',
        foreignKey: {
          name: 'StudentBadge_badgeId_fkey',
          columns: ['badgeId'],
          references: { schema: 'public', table: 'Badge', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'StudySession',
        foreignKey: {
          name: 'StudySession_studentId_fkey',
          columns: ['studentId'],
          references: { schema: 'public', table: 'Student', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TestAnswer',
        foreignKey: {
          name: 'TestAnswer_testResultId_fkey',
          columns: ['testResultId'],
          references: { schema: 'public', table: 'TestResult', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TestAnswer',
        foreignKey: {
          name: 'TestAnswer_questionId_fkey',
          columns: ['questionId'],
          references: { schema: 'public', table: 'Question', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TestAnswer',
        foreignKey: {
          name: 'TestAnswer_selectedOptionId_fkey',
          columns: ['selectedOptionId'],
          references: { schema: 'public', table: 'Option', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TestResult',
        foreignKey: {
          name: 'TestResult_studentId_fkey',
          columns: ['studentId'],
          references: { schema: 'public', table: 'Student', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
