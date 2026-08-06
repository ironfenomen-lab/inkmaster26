import type { Metadata } from "next";
import Link from "next/link";
import { BlogSidebar } from "@/components/blog-sidebar";
import { JsonLd } from "@/components/json-ld";
import { BlogContactChannelLine } from "@/components/blog-contact-channel";
import { articleLd } from "@/lib/site";

const published = "2026-08-06";

export const metadata: Metadata = {
  title: "Чем перекрыть старую тату: идеи cover-up | Ink Masters",
  description:
    "Как мастера придумывают эскиз поверх старой работы: какие стили и приёмы закрывают пигмент, от чего отталкиваться и когда нужен лазер.",
};

const ld = articleLd({
  headline: "Чем перекрыть старую тату: как мастера придумывают новый эскиз поверх старого",
  description:
    "Логика cover-up: какие стили закрывают старый пигмент и как рождается эскиз под перекрытие.",
  path: "/blog/cover-up-ideas",
  datePublished: published,
});

export default function BlogCoverUpIdeasPage() {
  return (
    <>
      <JsonLd data={ld} />
      <main className="page-hero">
        <div className="container">
          <div className="crumbs">
            <Link href="/">Главная</Link> / <Link href="/blog">Блог</Link> / Идеи перекрытия
          </div>
          <div className="section-kicker">Статья</div>
          <h1 className="section-title">
            Чем перекрыть старую тату: как мастера придумывают новый эскиз поверх старого
          </h1>
          <p className="section-desc">
            <strong>В статье:</strong> почему cover-up — это не «закрасить», а
            построить новую композицию вокруг старой; какие стили работают
            лучше всего; и когда честный ответ — сначала лазер.
          </p>
        </div>
        <section>
          <div className="container page-grid">
            <BlogSidebar />
            <article>
              <div className="content-block">
                <h2>Главный закон перекрытия</h2>
                <p>
                  Новая работа должна быть <strong>темнее и плотнее</strong>{" "}
                  старой в местах пересечения. Светлое поверх тёмного не ляжет —
                  старый пигмент проступит. Поэтому выбор эскиза под cover-up
                  начинается не с «что хочу», а с «что позволяет старая работа».
                </p>
                <h2>Что закрывает лучше всего</h2>
                <ul>
                  <li>
                    <strong>Плотная графика.</strong> Гравюрные штрихи, дотворк,
                    орнаменты — густая текстура съедает старые линии.
                  </li>
                  <li>
                    <strong>Насыщенный цвет и глубокие тени.</strong> Реалистика
                    и нео-традишнл с тёмными участками — рабочие инструменты
                    перекрытия.
                  </li>
                  <li>
                    <strong>Крупные формы.</strong> Чем крупнее новая работа,
                    тем больше свободы спрятать старую внутри композиции.
                  </li>
                </ul>
                <p>
                  Плохие кандидаты для перекрытия — тонкие линии, лёгкая
                  акварель, минимализм: там просто нечем закрыть старый пигмент.
                </p>
                <h2>Как рождается эскиз под перекрытие</h2>
                <p>
                  Мастер размечает фото старой работы: где самые тёмные зоны,
                  куда их можно вписать в новый сюжет. Тёмные пятна становятся
                  тенями, глубиной, фоном — а не тем, что нужно «спрятать любой
                  ценой». Хороший cover-up не выглядит перекрытием: это просто
                  цельная работа.
                </p>
                <h2>Когда сначала лазер</h2>
                <p>
                  Если старая работа очень тёмная или хочется лёгкий новый
                  эскиз, честный маршрут — пара сеансов осветления, потом
                  перекрытие. Подробнее о логике — на странице{" "}
                  <Link href="/udaleniye-tatu">удаления</Link> и{" "}
                  <Link href="/perekrytiye-tatu">перекрытия тату</Link>.
                </p>
                <h2>Краткий вывод</h2>
                <p>
                  Перекрыть можно почти всё — вопрос в свободе выбора эскиза.
                  Чем темнее старая работа, тем плотнее и темнее будет новая.
                  Начните с фото старой тату и разговора с мастером —{" "}
                  <Link href="/contacts#booking">контакты</Link> открыты.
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
