import type { Metadata } from "next";
import Link from "next/link";
import { BlogSidebar } from "@/components/blog-sidebar";
import { JsonLd } from "@/components/json-ld";
import { BlogContactChannelLine } from "@/components/blog-contact-channel";
import { articleLd } from "@/lib/site";

const published = "2026-08-06";

export const metadata: Metadata = {
  title: "Первая татуировка: чек-лист от идеи до заживления | Ink Masters",
  description:
    "Весь путь первой тату одним списком: идея, эскиз, подготовка, сеанс, уход. Что сделать на каждом шаге, чтобы не пожалеть о результате.",
};

const ld = articleLd({
  headline: "Первая татуировка: чек-лист от идеи до заживления",
  description:
    "Пошаговый чек-лист для первой татуировки: от выбора идеи и мастера до полного заживления.",
  path: "/blog/first-tattoo-checklist",
  datePublished: published,
});

export default function BlogFirstTattooChecklistPage() {
  return (
    <>
      <JsonLd data={ld} />
      <main className="page-hero">
        <div className="container">
          <div className="crumbs">
            <Link href="/">Главная</Link> / <Link href="/blog">Блог</Link> / Первая тату
          </div>
          <div className="section-kicker">Статья</div>
          <h1 className="section-title">
            Первая татуировка: чек-лист от идеи до заживления
          </h1>
          <p className="section-desc">
            <strong>В статье:</strong> весь путь первой тату — по шагам и без
            воды. Можно сохранить и просто отмечать пункты.
          </p>
        </div>
        <section>
          <div className="container page-grid">
            <BlogSidebar />
            <article>
              <div className="content-block">
                <h2>Шаг 1. Идея</h2>
                <ul>
                  <li>Соберите 5–7 референсов того, что нравится по духу</li>
                  <li>Сформулируйте смысл одной фразой — зачем вам эта тату</li>
                  <li>Подумайте о зоне: видимая или под одеждой</li>
                  <li>
                    Если страшно — начните с небольшой работы:{" "}
                    <Link href="/mini-tatu">мини-тату</Link> — нормальный первый шаг
                  </li>
                </ul>
                <h2>Шаг 2. Мастер и студия</h2>
                <ul>
                  <li>
                    Посмотрите портфолио — зажившие работы важнее свежих фото
                  </li>
                  <li>Проверьте отзывы и карты</li>
                  <li>
                    Задайте вопросы до записи —{" "}
                    <Link href="/konsultatsiya-tatu">консультация</Link> для этого
                    и существует
                  </li>
                  <li>
                    Гайд по выбору — <Link href="/blog/choice">здесь</Link>
                  </li>
                </ul>
                <h2>Шаг 3. Подготовка</h2>
                <ul>
                  <li>Выспитесь и поешьте перед сеансом</li>
                  <li>
                    Никакого алкоголя накануне —{" "}
                    <Link href="/blog/alcohol">почему это важно</Link>
                  </li>
                  <li>Одежда с доступом к зоне</li>
                  <li>
                    Полный список — в статье про{" "}
                    <Link href="/blog/preparation">подготовку</Link>
                  </li>
                </ul>
                <h2>Шаг 4. Сеанс</h2>
                <ul>
                  <li>Проверьте эскиз на коже до старта — это последний момент поправить</li>
                  <li>Говорите, если плохо — перерыв это нормально</li>
                  <li>
                    Про ощущения честно — в статье{" "}
                    <Link href="/blog/pain">«больно ли»</Link>
                  </li>
                </ul>
                <h2>Шаг 5. Заживление</h2>
                <ul>
                  <li>Следуйте инструкции мастера, а не советам из чатов</li>
                  <li>Не трогайте корочки</li>
                  <li>
                    Сроки и этапы — в материале{" "}
                    <Link href="/blog/healing">про заживление</Link>
                  </li>
                  <li>Что-то смущает — напишите мастеру, не гадайте</li>
                </ul>
                <h2>Краткий вывод</h2>
                <p>
                  Первая тату — это пять спокойных шагов, а не прыжок в
                  неизвестность. Начните с идеи и разговора:{" "}
                  <Link href="/contacts#booking">запись</Link> и{" "}
                  <Link href="/prices">цены</Link> — на сайте.
                </p>
                <p>
                  <BlogContactChannelLine variant="write" suffix="." />
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
