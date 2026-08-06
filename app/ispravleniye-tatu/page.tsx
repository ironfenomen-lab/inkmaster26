import type { Metadata } from "next";
import Link from "next/link";
import { LeadTieredCta } from "@/components/lead-tiered-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Исправление тату в Ставрополе — рестайл и коррекция | Ink Masters",
  description:
    "Исправление неудачных тату в Ink Masters, Ставрополь: рестайл, коррекция линий и теней, честная оценка — что можно доработать, а что проще перекрыть.",
};

export default function TattooFixPage() {
  return (
    <main className="page-hero">
      <div className="container">
        <div className="crumbs">
          <Link href="/">Главная</Link> / Исправление тату
        </div>
        <div className="section-kicker">Рестайл · {site.city}</div>
        <h1 className="section-title">Исправление татуировки в Ink Masters</h1>
        <p className="section-desc">
          Неудачная тату — не всегда приговор. Часто работу можно доработать:
          выровнять линии, усилить тени, добавить деталей — и она заиграет
          заново. Главное — честно оценить, что реально исправить, а что проще
          перекрыть целиком.
        </p>
        <LeadTieredCta>
          <Link className="btn btn-tertiary" href="/contacts#booking">
            Консультация
          </Link>
        </LeadTieredCta>
      </div>

      <section>
        <div className="container">
          <div className="content-block">
            <h2>Исправление и перекрытие — в чём разница</h2>
            <p>
              <strong>Исправление (рестайл)</strong> — когда основа остаётся:
              мастер работает с существующим рисунком, убирая слабые места.{" "}
              <strong>Перекрытие</strong> — когда поверх делается новая работа,
              и старую видно не будет. Граница между ними определяется по
              состоянию тату: иногда достаточно коррекции, иногда спасёт только{" "}
              <Link href="/perekrytiye-tatu">cover-up</Link>.
            </p>
          </div>

          <div className="content-block">
            <h2>Что обычно исправляют</h2>
            <ul>
              <li>Поплывшие или неровные контуры — перебивают линии заново</li>
              <li>Провалы в заливке и тенях — доводят плотность</li>
              <li>Скучную композицию — добавляют фон, детали, динамику</li>
              <li>Выцветшие участки — обновляют цвет и контраст</li>
              <li>Небольшие ошибки в элементах — перерисовывают деталь</li>
            </ul>
            <p>
              Буквы и надписи исправлять сложнее всего: там цена ошибки в
              миллиметрах, и часто честный вариант — вписать надпись в новую
              композицию.
            </p>
          </div>

          <div className="content-block">
            <h2>Как проходит работа</h2>
            <p>
              Сначала осмотр: смотрим работу вживую или по качественным фото,
              обсуждаем, что именно не нравится. Потом мастер предлагает план —
              что доработать, что оставить, сколько это займёт. Само исправление
              по ощущениям и заживлению — как обычный сеанс тату, только работа
              идёт по уже татуированной коже.
            </p>
          </div>

          <div className="content-block">
            <h2>Цена и сроки</h2>
            <p>
              Зависит от объёма: локальная коррекция контура — одна история,
              полный рестайл рукава — другая. Ориентиры по ценам — на странице{" "}
              <Link href="/prices">прайса</Link>, точную оценку даём после
              осмотра. Важно: исправлять можно только полностью зажившую работу.
            </p>
          </div>

          <div className="content-block">
            <h2>Частые вопросы</h2>
            <div className="tattoo-removal-faq">
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Мою тату сделали криво — что реально спасти?</strong>
                </p>
                <p>
                  Зависит от глубины и плотности ошибок. Пришлите фото — скажем
                  честно: доработка, перекрытие или сначала лазерное осветление.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Это больнее, чем обычная тату?</strong>
                </p>
                <p>
                  Ощущения сопоставимы с обычным сеансом на той же зоне.
                  Заживление — стандартное, по обычным правилам ухода.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Можно ли исправить свежую тату?</strong>
                </p>
                <p>
                  Нет — сначала полное заживление, это недели и месяцы. Работать
                  по незажившей коже нельзя.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>А если тату делал другой мастер?</strong>
                </p>
                <p>
                  Это нормальная ситуация — большинство исправлений и перекрытий
                  как раз по чужим работам.
                </p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h2>Следующий шаг</h2>
            <p>
              Пришлите фото работы при дневном свете и напишите, что именно не
              устраивает. Посмотрим и предложим вариант: доработка,{" "}
              <Link href="/perekrytiye-tatu">перекрытие</Link> или связка с{" "}
              <Link href="/udaleniye-tatu">лазером</Link>. Примеры работ — в{" "}
              <Link href="/portfolio">портфолио</Link>.
            </p>
            <LeadTieredCta>
              <Link className="btn btn-tertiary" href="/contacts#booking">
                Записаться
              </Link>
            </LeadTieredCta>
          </div>
        </div>
      </section>
    </main>
  );
}
