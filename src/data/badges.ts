export interface BadgeDefinition {
  id: string
  title: string
  description: string
  howToEarn: string
  image: string
  category: "test" | "streak" | "practice" | "mastery"
}

export const BADGES_CATALOG: BadgeDefinition[] = [
  {
    id: "first_test",
    title: "Перший тест",
    description: "Успішно складено вхідне тестування (Pre-test)",
    howToEarn: "Пройдіть вхідне тестування (Pre-test) перед початком вивчення теми",
    image: "/badges/first-test.png",
    category: "test",
  },
  {
    id: "streak_3",
    title: "Серія 3 дні",
    description: "3 дні поспіль щоденного навчання в застосунку",
    howToEarn: "Заходьте на сайт та розв'язуйте щонайменше 5 завдань щодня протягом 3 днів поспіль",
    image: "/badges/streak-3.png",
    category: "streak",
  },
  {
    id: "streak_7",
    title: "Серія 7 днів",
    description: "7 днів безперервного щоденного навчання",
    howToEarn: "Підтримуйте активний стрік, виконуючи щоденну норму 5 завдань 7 днів поспіль",
    image: "/badges/streak-7.png",
    category: "streak",
  },
  {
    id: "perfect_100",
    title: "100% у тесті",
    description: "Ідеальний результат у вхідному чи вихідному тесті",
    howToEarn: "Складіть Pre-test або Post-test без жодної помилки на 100% (10 з 10)",
    image: "/badges/perfect-100.png",
    category: "test",
  },
  {
    id: "tasks_10",
    title: "10 завдань",
    description: "Розв'язано перші 10 тренувальних завдань",
    howToEarn: "Розв'яжіть щонайменше 10 унікальних тестових завдань у тренажері",
    image: "/badges/tasks-10.png",
    category: "practice",
  },
  {
    id: "tasks_25",
    title: "25 завдань",
    description: "Розв'язано 25 тренувальних завдань",
    howToEarn: "Розв'яжіть 25 унікальних завдань із бази тестів теми",
    image: "/badges/tasks-25.png",
    category: "practice",
  },
  {
    id: "tasks_50",
    title: "50 завдань",
    description: "Розв'язано 50 тренувальних завдань",
    howToEarn: "Опрацюйте майже всю базу завдань (50 тестів із 60)",
    image: "/badges/tasks-50.png",
    category: "practice",
  },
  {
    id: "master_knowledge",
    title: "Майстер знань",
    description: "Повне завершення навчального курсу та складання Post-test",
    howToEarn: "Опрацюйте конспект, виконайте норматив завдань та складіть підсумковий Post-test",
    image: "/badges/master-knowledge.png",
    category: "mastery",
  },
]
