import type { Metadata } from "next";
import Link from "next/link";
import { LeadTieredCta } from "@/components/lead-tiered-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Консультация перед тату в Ставрополе — бесплатно | Ink Masters",
  description:
    "Бесплатная консультация перед тату в Ink Masters, Ставрополь: обсудим идею, зону, цену и сроки. Очно или в переписке — без обязательств по записи.",
};

export default function TattooConsultPage() {
  return (
    <main className="page-hero">
      <div className="container">
        <div className="crumbs">
          <Link href="/">Главная</Link> / Консультация
        </div>
        <div className="section-kicker">Первый шаг · {site.city}</div>
        <h1 className="section-title">Консультация перед татуировкой</h1>
        <p className="section-desc">
          Консультация — это спокойный разговор до всякой записи: обсуждаем
          идею, зону, цену и сроки. Ни к чему не обязывает — после неё вы
          просто понимаете, что вас ждёт, и принимаете решение.
        </p>
        <LeadTieredCta>
          <Link className="btn btn-tertiary" href="/contacts#booking">
            Записаться на консультацию
          </Link>
        </LeadTieredCta>
      </div>

      <section>
        <div className="container">
          <div className="content-block">
            <h2>Что происходит на консультации</h2>
            <p>
              Разговор занимает 15–30 минут. Вы рассказываете идею — словами,
              картинками, как получится. Мастер смотрит зону, задаёт вопросы и
              по итогу вы оба понимаете: что будем делать, какого размера,
              сколько это займёт по времени и деньгам, когда можно начать.
            </p>
            <p>
              Консультация возможна очно в студии на{" "}
              {site.street} или в переписке — для простых задач этого
              достаточно.
            </p>
          </div>

          <div className="content-block">
            <h2>Что стоит спросить у мастера</h2>
            <ul>
              <li>Как эта идея будет смотреться именно на моей зоне?</li>
              <li>Как тату будет стареть — что станет с линиями через годы?</li>
              <li>Сколько сеансов нужно и какой интервал между ними?</li>
              <li>Что входит в цену — эскиз, коррекция, повторный сеанс?</li>
              <li>Какой уход потребуется именно мне?</li>
              <li>Есть ли у этой идеи подводные камни, о которых я не знаю?</li>
            </ul>
            <p>
              Хороший признак: мастер отвечает прямо, в том числе «не советую»
              и «это будет дороже, чем вы думаете».
            </p>
          </div>

          <div className="content-block">
            <h2>Как подготовиться</h2>
            <ul>
              <li>Соберите референсы — картинки, которые нравятся по духу</li>
              <li>Подумайте о зоне и примерном размере</li>
              <li>Запишите вопросы — в студии они забываются</li>
              <li>Если речь о перекрытии или шраме — будьте готовы показать зону</li>
            </ul>
            <p>
              Полезно заранее прочитать материалы блога:{" "}
              <Link href="/blog/price">из чего складывается цена</Link>,{" "}
              <Link href="/blog/preparation">подготовка к сеансу</Link>,{" "}
              <Link href="/blog/style-choice">как выбрать стиль</Link>.
            </p>
          </div>

          <div className="content-block">
            <h2>Консультация для сложных случаев</h2>
            <p>
              Для некоторых задач консультация — обязательный первый шаг:{" "}
              <Link href="/perekrytiye-tatu">перекрытие старой работы</Link>,{" "}
              <Link href="/ispravleniye-tatu">исправление</Link>,{" "}
              <Link href="/tatuirovka-na-shram">тату на шраме</Link>,{" "}
              <Link href="/udaleniye-tatu">лазерное удаление</Link>. Там без
              осмотра зоны честных ответов не бывает.
            </p>
          </div>

          <div className="content-block">
            <h2>Частые вопросы</h2>
            <div className="tattoo-removal-faq">
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Консультация платная?</strong>
                </p>
                <p>
                  Нет. Вы приходите, обсуждаем задачу — дальше решаете сами.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Можно просто в переписке?</strong>
                </p>
                <p>
                  Да, для большинства идей достаточно переписки с референсами и
                  фото зоны. Очная встреча нужна для сложных случаев.
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Меня будут уговаривать записаться?</strong>
                </p>
                <p>
                  Нет. Задача консультации — дать вам полную картину. Если
                  идея сырая, честно скажем «подумайте ещё».
                </p>
              </div>
              <div className="tattoo-removal-faq-item">
                <p>
                  <strong>Сколько ждать записи после консультации?</strong>
                </p>
                <p>
                  Зависит от загрузки и размера проекта — ближайшие окна
                  называем сразу на консультации.
                </p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h2>Следующий шаг</h2>
            <p>
              Напишите нам в Telegram или VK, позвоните — расскажите идею в
              двух словах, и договоримся о формате. Если хотите сначала
              посмотреть работы — <Link href="/portfolio">портфолио</Link> и{" "}
              <Link href="/reviews">отзывы</Link> открыты.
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
