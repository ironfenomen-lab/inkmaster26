import type { Metadata } from "next";
import Link from "next/link";
import { BlogSidebar } from "@/components/blog-sidebar";
import { JsonLd } from "@/components/json-ld";
import { BlogContactChannelLine } from "@/components/blog-contact-channel";
import { articleLd } from "@/lib/site";

const published = "2026-08-06";

export const metadata: Metadata = {
  title: "Тату и солнце: защита свежей и старой работы | Ink Masters",
  description:
    "Почему свежую тату нельзя на пляж и как солнце старит старые работы. Правила защиты: SPF, одежда, сроки — чтобы цвет держался годами.",
};

const ld = articleLd({
  headline: "Тату и солнце: почему свежую работу нельзя на пляж и как защищать старую",
  description:
    "Как ультрафиолет влияет на свежую и зажившую татуировку и что делать, чтобы цвет не выгорал.",
  path: "/blog/tattoo-and-sun",
  datePublished: published,
});

export default function BlogTattooAndSunPage() {
  return (
    <>
      <JsonLd data={ld} />
      <main className="page-hero">
        <div className="container">
          <div className="crumbs">
            <Link href="/">Главная</Link> / <Link href="/blog">Блог</Link> / Тату и солнце
          </div>
          <div className="section-kicker">Статья</div>
          <h1 className="section-title">
            Тату и солнце: почему свежую работу нельзя на пляж и как защищать старую
          </h1>
          <p className="section-desc">
            <strong>В статье:</strong> ультрафиолет — главный враг пигмента и в
            первые недели, и через годы. Что происходит с тату на солнце и как
            защищать её без фанатизма.
          </p>
        </div>
        <section>
          <div className="container page-grid">
            <BlogSidebar />
            <article>
              <div className="content-block">
                <h2>Свежая тату и солнце: почему категорически нельзя</h2>
                <p>
                  Свежая татуировка — это заживающая кожа. УФ в этот период
                  делает сразу три неприятные вещи: усиливает воспаление,
                  растягивает сроки заживления и вымывает пигмент, который ещё
                  не «осел». Результат — пятнистая, побледневшая работа, которую
                  придётся исправлять.
                </p>
                <p>
                  Поэтому правило простое: на весь период заживления — никакого
                  прямого солнца на зону. Обычно это минимум несколько недель,
                  точные сроки — в статье про{" "}
                  <Link href="/blog/healing">заживление</Link>.
                </p>
                <h2>А что со старой, зажившей тату?</h2>
                <p>
                  Пигмент живёт в коже годами, и солнце потихоньку его
                  разрушает — именно поэтому тату со временем выгорают. Быстрее
                  всего стареют работы на зонах, которые всегда открыты: кисти,
                  предплечья, плечи летом. Чёрный держится лучше, цветные и
                  тонкие линии уходят быстрее.
                </p>
                <h2>Как защищать тату на солнце</h2>
                <ul>
                  <li>
                    <strong>SPF 50 на тату</strong>, когда зона открыта — это
                    главная привычка, которая продлевает жизнь работе на годы
                  </li>
                  <li>
                    <strong>Одежда лучше крема</strong> — лёгкая ткань закрывает
                    надёжнее любого SPF
                  </li>
                  <li>
                    <strong>Не планируйте тату накануне отпуска</strong> — либо
                    море откладывается, либо тату
                  </li>
                  <li>
                    Солярий — то же солнце, только концентрированное
                  </li>
                </ul>
                <h2>Если тату уже выгорела</h2>
                <p>
                  Поблекшую работу часто можно обновить — освежить контур и
                  цвет. Это задача{" "}
                  <Link href="/ispravleniye-tatu">исправления</Link>: мастер
                  смотрит, что осталось в коже, и предлагает план.
                </p>
                <h2>Краткий вывод</h2>
                <p>
                  Свежую тату — от солнца полностью, зажившую — под SPF и
                  одежду. Это самая дешёвая страховка вашей работы. Вопросы по
                  уходу — <Link href="/blog/care">здесь</Link>, а записаться —
                  через <Link href="/contacts#booking">контакты</Link>.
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
