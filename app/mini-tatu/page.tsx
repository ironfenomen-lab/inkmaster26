import type { Metadata } from "next";
import Link from "next/link";
import { LeadTieredCta } from "@/components/lead-tiered-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Мини-тату в Ставрополе — маленькие татуировки от 3000 ₽ | Ink Masters",
  description:
    "Маленькие тату в Ink Masters, Ставрополь: аккуратные работы на запястье, щиколотке, за ухом. Короткий сеанс, цена от 3000 ₽. Запись и эскиз.",
};

export default function MiniTattooPage() {
  return (
    <main className="page-hero">
      <div className="container">
        <div className="crumbs">
          <Link href="/">Главная</Link> / Мини-тату
        </div>
        <div className="section-kicker">Маленькие работы · {site.city}</div>
        <h1 className="section-title">Мини-тату в Ink Masters</h1>
        <p className="section-desc">
          Маленькая татуировка — отличный способ попробовать себя в тату без
          большого сеанса и большого бюджета. Но «маленькая» не значит
          «простая»: на миниатюре видна каждая линия, и аккуратность здесь
          решает всё.
        </p>
        <LeadTieredCta>
          <Link className="btn btn-tertiary" href="/contacts#booking">
            Записаться
          </Link>
        </LeadTieredCta>
      </div>

      <section>
        <div className="container">
          <div className="content-block">
            <h2>Что считается мини-тату</h2>
            <p>
              Обычно — работа до 5–7 см: символ, надпись, маленький предмет,
              тонкая ветка, звезда, знак. Такая работа делается за один короткий
              сеанс — от получаса до пары часов вместе с подготовкой и
              переводом эскиза.
            </p>
            <p>
              Важный нюанс: слишком мелкие детали со временем «съезжаются» —
              пигмент в коже немного расплывается за годы. Поэтому мастер может
              предложить чуть увеличить размер или упростить деталь. Это не
              отговорка, а забота о том, как тату будет выглядеть через пять лет.
            </p>
          </div>

          <div className="content-block">
            <h2>Популярные зоны для мини-тату</h2>
            <ul>
              <li>Запястье и внутренняя сторона предплечья</li>
              <li>Щиколотка и стопа</li>
              <li>За ухом и шея</li>
              <li>Пальцы и кисть (заживают и живут капризнее — обсуждается отдельно)</li>
              <li>Ключица, ребро, задняя сторона плеча</li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Сколько стоит мини-тату</h2>
            <p>
              Работы в студии — от 3000 ₽, это ориентир для небольшой
              несложной тату. Итог зависит от эскиза: тонкая линия и плотная
              заливка — разная работа. Подробнее о том, из чего складывается
              цена, — на странице <Link href="/prices">цен</Link>.
            </p>
          </div>

          <div className="content-block">
            <h2>Мини-тату как первая</h2>
            <p>
              Многие начинают именно с маленькой работы — и это разумно: вы
              знакомитесь с ощущениями, с процессом заживления, с тем, как
              ухаживать за тату. Если планируете первый раз — загляните в{" "}
              <Link href="/blog/preparation">статью про подготовку к сеансу</Link>{" "}
              и <Link href="/blog/healing">про сроки заживления</Link>.
            </p>
          </div>

          <div className="content-block">
            <h2>Частые вопросы</h2>
            <div className="tattoo-removal-faq">
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Сколько времени займёт сеанс?</strong>
                </p>
                <p>
                  Сама работа обычно 20–60 минут, плюс подготовка, перевод
                  эскиза и инструкция по уходу. Закладывайте около полутора
                  часов на визит.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Можно прийти со своим эскизом?</strong>
                </p>
                <p>
                  Да. Мастер посмотрит его глазами татуировщика: хватит ли
                  размера, не слишком ли мелкие детали — и при необходимости
                  предложит доработку. Подробнее — на странице про{" "}
                  <Link href="/eskiz-tatu">эскиз на заказ</Link>.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Мини-тату бледнеет быстрее?</strong>
                </p>
                <p>
                  Тонкие линии и мелкие детали действительно требуют аккуратного
                  ухода и защиты от солнца. При правильном уходе хорошо сделанная
                  мини-тату живёт годами.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Нужна ли консультация на такую маленькую работу?</strong>
                </p>
                <p>
                  Достаточно короткой переписки: пришлите идею и зону — скажем
                  цену и подберём дату. Если сомневаетесь — приходите на{" "}
                  <Link href="/konsultatsiya-tatu">консультацию</Link>.
                </p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h2>Следующий шаг</h2>
            <p>
              Посмотрите примеры в <Link href="/portfolio">портфолио</Link>,
              пришлите свою идею — и договоримся о дате. Маленькие работы часто
              можно сделать в ближайшие дни.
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
