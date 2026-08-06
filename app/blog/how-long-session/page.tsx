import type { Metadata } from "next";
import Link from "next/link";
import { BlogSidebar } from "@/components/blog-sidebar";
import { JsonLd } from "@/components/json-ld";
import { BlogContactChannelLine } from "@/components/blog-contact-channel";
import { articleLd } from "@/lib/site";

const published = "2026-08-06";

export const metadata: Metadata = {
  title: "Сколько длится сеанс тату: время и ориентиры | Ink Masters",
  description:
    "От чего зависит длительность тату-сеанса: размер, зона, сложность, ваша выносливость. Сколько часов закладывать и как понять свою норму.",
};

const ld = articleLd({
  headline: "Сколько длится сеанс тату: от чего зависит время и как понять свою норму",
  description:
    "Ориентиры по длительности сеанса татуировки и от чего реально зависит время в кресле.",
  path: "/blog/how-long-session",
  datePublished: published,
});

export default function BlogHowLongSessionPage() {
  return (
    <>
      <JsonLd data={ld} />
      <main className="page-hero">
        <div className="container">
          <div className="crumbs">
            <Link href="/">Главная</Link> / <Link href="/blog">Блог</Link> / Длительность сеанса
          </div>
          <div className="section-kicker">Статья</div>
          <h1 className="section-title">
            Сколько длится сеанс тату: от чего зависит время и как понять свою норму
          </h1>
          <p className="section-desc">
            <strong>В статье:</strong> маленькая работа — час, крупная — целый
            день или несколько сеансов. Разбираем, от чего зависит время и как
            подготовиться к длинному дню.
          </p>
        </div>
        <section>
          <div className="container page-grid">
            <BlogSidebar />
            <article>
              <div className="content-block">
                <h2>Грубые ориентиры по времени</h2>
                <ul>
                  <li>
                    <strong>Мини-тату</strong> (до 5–7 см) — 20–60 минут работы,
                    около полутора часов визита. Подробнее —{" "}
                    <Link href="/mini-tatu">здесь</Link>
                  </li>
                  <li>
                    <strong>Средняя работа</strong> (ладонь — предплечье) —
                    2–4 часа
                  </li>
                  <li>
                    <strong>Крупный проект</strong> — рукав, спина — дни работы,
                    разбитые на сеансы по 4–6 часов с перерывами на заживление
                  </li>
                </ul>
                <h2>От чего зависит длительность</h2>
                <ul>
                  <li>
                    <strong>Размер и детализация.</strong> Плотная тень и
                    мелкие детали — это часы иглы.
                  </li>
                  <li>
                    <strong>Зона.</strong> Подвижные и чувствительные места
                    работают медленнее и требуют перерывов.
                  </li>
                  <li>
                    <strong>Ваша выносливость.</strong> Через 3–4 часа у
                    большинства падает концентрация и растёт чувствительность —
                    это нормально, мастер это учитывает.
                  </li>
                  <li>
                    <strong>Подготовка.</strong> Выспавшийся и поевший человек
                    держит сеанс заметно легче — см.{" "}
                    <Link href="/blog/preparation">подготовку</Link>.
                  </li>
                </ul>
                <h2>Как понять свою норму</h2>
                <p>
                  Если это первая тату — не начинайте с марафона: возьмите
                  работу на 1–3 часа и поймёте, как ваш организм реагирует.
                  Про ощущения честно — в статье{" "}
                  <Link href="/blog/pain">«больно ли»</Link>. Свою норму вы
                  почувствуете: когда внимание уплывает, а кожа «звенит» — это
                  сигнал заканчивать на сегодня.
                </p>
                <h2>Длинный сеанс: как пережить</h2>
                <ul>
                  <li>Еда до, вода и перекус с собой</li>
                  <li>Удобная одежда, заряженный телефон, наушники</li>
                  <li>Перерывы — не стесняйтесь просить</li>
                  <li>Никаких планов на вечер после длинного сеанса</li>
                </ul>
                <h2>Краткий вывод</h2>
                <p>
                  Время сеанса = размер × детализация × ваша выносливость.
                  Точную оценку для вашей идеи мастер называет на{" "}
                  <Link href="/konsultatsiya-tatu">консультации</Link>. Запись —
                  через <Link href="/contacts#booking">контакты</Link>, ориентиры
                  по ценам — <Link href="/prices">здесь</Link>.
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
