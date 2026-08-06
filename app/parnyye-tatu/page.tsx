import type { Metadata } from "next";
import Link from "next/link";
import { LeadTieredCta } from "@/components/lead-tiered-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Парные тату в Ставрополе — татуировки для двоих | Ink Masters",
  description:
    "Парные тату для двоих в Ink Masters, Ставрополь: одинаковые и дополняющие эскизы, запись вдвоём, подбор идеи. Пары, друзья, родные — запись на сеанс.",
};

export default function CoupleTattooPage() {
  return (
    <main className="page-hero">
      <div className="container">
        <div className="crumbs">
          <Link href="/">Главная</Link> / Парные тату
        </div>
        <div className="section-kicker">Для двоих · {site.city}</div>
        <h1 className="section-title">Парные тату в Ink Masters</h1>
        <p className="section-desc">
          Парная татуировка — общий символ для двоих: пары, лучшие друзья,
          брат с сестрой. Это может быть одинаковый рисунок, две половинки
          одной идеи или разные эскизы, связанные общим смыслом.
        </p>
        <LeadTieredCta>
          <Link className="btn btn-tertiary" href="/contacts#booking">
            Записаться вдвоём
          </Link>
        </LeadTieredCta>
      </div>

      <section>
        <div className="container">
          <div className="content-block">
            <h2>Какие бывают парные тату</h2>
            <ul>
              <li>
                <strong>Одинаковые.</strong> Один и тот же символ у обоих —
                самый простой и надёжный вариант.
              </li>
              <li>
                <strong>Половинки.</strong> Рисунок складывается в целое, когда
                вы рядом: две части сердца, луна и солнце, недостающие куски
                пазла.
              </li>
              <li>
                <strong>Диалог.</strong> Разные, но связанные образы: замок и
                ключ, стрела и цель, фраза, разбитая на две части.
              </li>
              <li>
                <strong>Общий стиль.</strong> Разные рисунки, но в одной
                манере, одной линии — смысл знаете только вы двое.
              </li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Как выбрать идею, о которой не пожалеете</h2>
            <p>
              Главный совет мастера: выбирайте символ, который имеет смысл и
              сам по себе. Имена и портреты — самый рискованный жанр парных тату,
              а вот абстрактный знак, дата, общая отсылка спокойно живут на
              коже в любых жизненных сценариях. Это не суеверие, а практика:
              тату остаётся, и хорошо, когда она нравится даже вне контекста.
            </p>
          </div>

          <div className="content-block">
            <h2>Как проходит запись вдвоём</h2>
            <p>
              Обычно всё начинается с общей переписки: вы присылаете идею,
              обсуждаем эскиз для каждого. В день сеанса можно прийти вместе —
              работы делаются по очереди, второй ждёт в студии. Маленькие парные
              тату часто укладываются в один визит.
            </p>
            <p>
              Если идея пока размытая — начните с{" "}
              <Link href="/konsultatsiya-tatu">консультации</Link>: подберём
              вариант, который подойдёт обоим и по смыслу, и по зоне.
            </p>
          </div>

          <div className="content-block">
            <h2>Зоны и размер</h2>
            <p>
              Парные тату почти всегда небольшие: запястья, предплечья,
              щиколотки, ребро. Важно, чтобы зона подходила обоим — не
              обязательно одинаковое место: один и тот же эскиз может лежать у
              одного на запястье, у другого на плече. Про цены на небольшие
              работы — раздел <Link href="/prices">цен</Link> и страница{" "}
              <Link href="/mini-tatu">мини-тату</Link>.
            </p>
          </div>

          <div className="content-block">
            <h2>Частые вопросы</h2>
            <div className="tattoo-removal-faq">
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Можно ли сделать в один день?</strong>
                </p>
                <p>
                  Да, если работы небольшие — делаем по очереди в один визит.
                  Крупные проекты планируем на разные сеансы.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>А если у нас разные идеи эскиза?</strong>
                </p>
                <p>
                  Это нормально. Найдём общий знаменатель: один стиль, одна
                  тема — и два разных рисунка, которые читаются как пара.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Парные тату дороже обычных?</strong>
                </p>
                <p>
                  Нет — это две обычные работы по обычной цене. Ориентиры — на{" "}
                  <Link href="/prices">странице цен</Link>.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Стоит ли набивать имена друг друга?</strong>
                </p>
                <p>
                  Честно отговорим и предложим альтернативу: символ, дату,
                  координаты места. Смысл сохранится, а рисков меньше.
                </p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h2>Следующий шаг</h2>
            <p>
              Обсудите идею вдвоём, соберите пару референсов — и напишите нам.
              Посмотреть, как выглядят аккуратные небольшие работы, можно в{" "}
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
