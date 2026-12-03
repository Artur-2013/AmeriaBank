/*
 * 1. React app creation methods
 *  - Vite:  npm create vite@latest my-app -- --template react
 *  - CRA:   npx create-react-app my-app   (հնացած)
 *  - Next.js: npx create-next-app@latest
 *  - CDN:   <script> React + ReactDOM + Babel (միայն թեստի համար)
 *
 * 2. JSX + 3. Babel
 *  JSX-ը HTML-ի նման գրելաձև է JavaScript-ում։ Բրաուզերը այն չի հասկանում,
 *  Babel-ը այն կոմպիլյացնում է React.createElement(...) կանչերի։
 *    JSX:    <h1 className="t">Բարև</h1>
 *    Babel → React.createElement("h1", { className: "t" }, "Բարև")
 */

import React, { useState } from "react";
import "./poxancumnerHashvin.css";

const PROMO_IMG = "https://ameriabank.am/Portals/0/Images/New-home/cta2.png";
const HERO_IMG =
  "https://ameriabank.am/Portals/0/Images/internal-pages/transfer-to-account.png";

/* 4. React.createElement (առանց JSX) + 5. Props + 6. children */
function Section({ className, children }) {
  return React.createElement("section", { className }, children);
}

/* 7. Class component + 8. Event Handler */
class ChatWidget extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: true };
    this.handleToggle = this.handleToggle.bind(this);
  }

  handleToggle() {
    this.setState((prev) => ({ open: !prev.open }));
  }

  render() {
    return (
      <div className="ph-chat">
        {this.state.open && (
          <div className="ph-chat-bubble">{this.props.message}</div>
        )}
        <button className="ph-chat-btn" onClick={this.handleToggle}>
          💬
        </button>
      </div>
    );
  }
}

/* Functional components + Props */
function TabButton({ title, active, onClick }) {
  return (
    <button className={`ph-tab ${active ? "active" : ""}`} onClick={onClick}>
      {title}
    </button>
  );
}

/* Props + children (նկարագրությունը children է) */
function InfoCard({ title, icon, href = "#", children }) {
  const handleMore = (e) => {
    e.preventDefault();
    console.log(`Բացվեց՝ ${title}`);
  };

  return (
    <div className="ph-card">
      <div className="ph-card-body">
        <div className="ph-card-top">
          <h3>{title}</h3>
          <span className="ph-card-icon">{icon}</span>
        </div>
        <p>{children}</p>
      </div>

      <a href={href} className="ph-card-footer" onClick={handleMore}>
        <span>Իմանալ ավելին</span>
        <span className="ph-card-arrow">→</span>
      </a>
    </div>
  );
}

function SideMenu({ items, activeIndex = 0 }) {
  return (
    <aside className="ph-sidebar">
      {items.map((label, i) => (
        <a
          key={label}
          href="#"
          className={i === activeIndex ? "active" : ""}
          onClick={(e) => e.preventDefault()}
        >
          {label}
        </a>
      ))}
    </aside>
  );
}

/* 9. Fragment՝ <React.Fragment key> աղյուսակի վերնագրում */
function TermsTable({ rows }) {
  return (
    <div className="ph-table-wrap">
      <table className="ph-table">
        <thead>
          <tr className="ph-table-group">
            <th colSpan={4}>
              Թղթային եղանակով ներկայացվող վճարման հանձնարարականներ
            </th>
            <th colSpan={4}>
              Ինտերնետ/ Մոբայլ-բանկինգ համակարգով, Հեռախոս – բանկ ծառայության
              միջոցով ներկայացվող վճարման հանձնարարականներ
              <div className="ph-table-note">
                (բացառությամբ ներբանկային փոխանցումների, որոնք փոխանցվում են
                ոչ ուշ, քան հաջորդ բանկային օրը)
              </div>
            </th>
          </tr>
          <tr className="ph-table-head">
            {[0, 1, 2, 3].map((i) => (
              <React.Fragment key={i}>
                <th>Ընդունում</th>
                <th>Հաշվից ելքագրում</th>
              </React.Fragment>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Notes({ notes }) {
  return (
    <div className="ph-notes">
      {notes.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
    </div>
  );
}

/* ─────────── Տվյալներ ─────────── */

const TABLE_ROWS = [
  [
    "Մինչև ժամը 16:00",
    "Նույն բանկային օրը",
    "Ժամը 16:00-ից հետո",
    "Հաջորդ բանկային օրը",
    "Մինչև ժամը 17:00",
    "Նույն բանկային օրը",
    "Ժամը 17:00-ից հետո",
    "Հաջորդ բանկային օրը",
  ],
];

const NOTES = [
  "Հեռախոս-բանկ ծառայության միջոցով իրականացվող ներբանկային փոխանցումները կատարվում են նույն օրվա ընթացքում։",
  "Քարտային հաշիվներից փոխանցումներ կատարելիս 4-րդ գլխով սահմանված փոխանցումների միջնորդավճարներին գումարվում են նաև քարտային հաշիվներից փոխանցումների համար սահմանված միջնորդավճարները (տես Քարտերի տրամադրման և սպասարկման պայմաններ)։",
  "Անկախ վերոհիշյալ աղյուսակում նշված տվյալներից՝ փոխանցման ենթակա գումարը ելքագրվում է հաշվից նույն բանկային օրվա ընթացքում, եթե գործարքը կատարվում է մասնագետ-գանձապահի կողմից։",
  "*Վճարահաշվարկային կազմակերպությունների հաշվին գումարի փոխանցման դեպքում կիրառվում է 0.3% նվազագույնը՝ 5,000 ՀՀ դրամ միջնորդավճար։",
  "**Մինչև ժամը 13:00 ներկայացված թղթային վճարման հանձնարարականները և մինչև 14:00 ներկայացված էլեկտրոնային վճարման հանձնարարականները կատարվում են նույն օրվա ընթացքում։",
  "***Ժամը 13:00-ից մինչև 15:00-ը թղթային եղանակով ներկայացված և ժամը 14:00-ից մինչև 15:15-ը էլեկտրոնային եղանակով ներկայացված, 50 մլն դրամը չգերազանցող վճարման հանձնարարականների հիման վրա նույն բանկային օրը փոխանցում կատարելու համար գանձվում է 10,000 ՀՀ դրամ միջնորդավճար յուրաքանչյուր վճարման հանձնարարականի համար։ Եթե գործարքի կատարման համար հաճախորդից պահանջվեն հիմնավորող փաստաթղթեր, ապա փոխանցումը կկատարվի միայն վերջիններիս պատշաճ ուսումնասիրությունից հետո, և, եթե պատշաճ ուսումնասիրության արդյունքում փոխանցումը չկատարվի նույն բանկային օրվա ընթացքում, ապա 10,000 ՀՀ դրամ միջնորդավճարը չի գանձվի Հաճախորդից։ Սույն սակագինը կիրառվում է նաև 50 մլն ՀՀ դրամը գերազանցող յուրաքանչյուր վճարման հանձնարարականի դեպքում, եթե Բանկը հնարավորություն ունի բացառության կարգով վերոնշյալ պայման/ներ/ով նույն բանկային օրը կատարել վճարման հանձնարարականը։",
  "ՀՀ ԿԲ-ում բացված հաշիվներին կատարվող փոխանցումների դեպքում սույն սակագինը չի կիրառվում։",
];

const TABS = [
  {
    title: "Վճարման հանձնարարականներ",
    text: "Բանկը թղթային եղանակով և հեռակառավարման համակարգերով վճարման հանձնարարականները ընդունում և փոխանցման ենթակա գումարը հաշվից ելքագրում է համաձայն ստորև սահմանված ժամանակացույցի՝ հաճախորդի հաշվին փոխանցման ենթակա գումարի փաստացի առկայության պարագայում։",
  },
  { title: "Օգտակար հղումներ", text: "Այստեղ կլինեն օգտակար հղումները։" },
  {
    title: "Քեզ կհետաքրքրի նաև",
    text: "Այստեղ կլինեն առաջարկվող ծառայությունները։",
  },
];

const SIDE_ITEMS = [
  "Փոխանցումներ հաշվին",
  "Փոխանցումներ հեռախոսահամարով",
  "Քարտից քարտ փոխանցումներ",
];

/* ─────────── Գլխավոր functional component ─────────── */

function PoxancumnerHashvin() {
  const [tab, setTab] = useState(0);

  // Event Handlers
  const handleFeedback = () =>
    alert("Շնորհակալություն, շուտով կարծիք թողնելու ձևը կբացվի։");
  const handleApply = () => alert("Օնլայն դիմումի էջը կբացվի։");

  return (
    // 9. Fragment (կարճ գրելաձև)
    <>
      {/* 1. Հերոս */}
      <Section className="ph-hero">
        <button className="ph-side-tab" onClick={handleFeedback}>
          Թողնել կարծիք
        </button>

        <div className="ph-text">
          <h1>Փոխանցում հաշվին</h1>
          <p>Մեզ հետ աշխարհն այնքան մոտ է</p>
        </div>

        <img className="ph-image" src={HERO_IMG} alt="Փոխանցում հաշվին" />

        <ChatWidget message="Հարցեր ունե՞ս" />
      </Section>

      {/* 2. Տեքստ + կողմնային մենյու */}
      <Section className="ph-content">
        <div className="ph-main">
          <h2>Փոխանցում հաշվին Հայաստանում</h2>
          <p>
            Քեզ անհրաժեշտ է կատարել փոխանցումներ վճարման հանձնարարագրերի հիման
            վրա։ Ամերիաբանկի ցանկացած մասնաճյուղում, Օնլայն/Մոբայլ բանկինգ և
            հեռախոսային բանկինգ ծառայությունների միջոցով դու կարող ես անել
            փոխանցումներ Հայաստանի և օտարերկրյա բանկեր ինչպես ՀՀ դրամով, այնպես
            էլ արտարժույթով։
          </p>
          <p>
            Վճարման հանձնարարագրերի հիման վրա փոխանցումները կատարվում են
            յուրաքանչյուր բանկային օր՝ գործառնական ժամերին, իսկ «ՀՀ
            Բանկ-հաճախորդ» համակարգի միջոցով ստացվող հանձնարարագրերը՝ ավտոմատ
            կերպով։
          </p>
          <p>
            Բանկային ծառայություններից օգտվելիս դու պետք է ունենաս ՀՀ դրամով
            բանկային հաշիվ։
          </p>
          <p>
            Հաշվի մասին ամբողջական տեղեկատվությունը տե՛ս{" "}
            <a href="#">այստեղ</a>։
          </p>
        </div>

        <SideMenu items={SIDE_ITEMS} activeIndex={0} />
      </Section>

      {/* 3. Դեռ չունե՞ս հաշիվ */}
      <Section className="ph-promo-wrap">
        <div className="ph-promo">
          <div className="ph-promo-text">
            <h2>Դեռ չունե՞ս հաշիվ Ամերիաբանկում</h2>
            <p>
              Բացիր հաշիվ օնլայն, ստացիր անվճար հաշիվ, մեկ Visa Classic կամ
              MasterCard Standard քարտ և օնլայն/մոբայլ բանկինգ։
            </p>
            <button className="ph-promo-btn" onClick={handleApply}>
              Դիմիր օնլայն
            </button>
          </div>
          <img className="ph-promo-img" src={PROMO_IMG} alt="Դիմիր օնլայն" />
        </div>
      </Section>

      {/* 4. Պայմաններ և սակագներ */}
      <Section className="ph-terms">
        <h2>Պայմաններ և սակագներ</h2>

        <div className="ph-tabs">
          {TABS.map((t, i) => (
            <TabButton
              key={t.title}
              title={t.title}
              active={tab === i}
              onClick={() => setTab(i)}
            />
          ))}
        </div>

        <p className="ph-terms-text">{TABS[tab].text}</p>

        {tab === 0 && (
          <>
            <TermsTable rows={TABLE_ROWS} />
            <Notes notes={NOTES} />
          </>
        )}
        <hr className="ph-terms-line" />
      </Section>

      {/* 5. Քարտեր */}
      <Section className="ph-cards">
        <InfoCard title="Հաշիվներ և փոխանցումներ" icon="▤">
          Հաշվի տարբեր տեսակներ՝ ընթացիկ, խնայողական և ավելին՝ քո առօրյա
          բանկային կարիքները բավարարելու համար։
        </InfoCard>

        <InfoCard title="Վճարային քարտեր" icon="▭">
          Պատվիրիր Ամերիայի վճարային քարտերը և ստացիր մի շարք
          առավելություններ։
        </InfoCard>

        <InfoCard title="Ավանդ «Ամերիա»" icon="◍">
          Եթե խնայողություններ կատարելիս նախընտրություն տաս «Ամերիա» ավանդին,
          ինքդ կսահմանես ավանդի պայմանները, իսկ մենք կօգնենք գտնել դրանց
          լավագույն համադրությունը։
        </InfoCard>
      </Section>
    </>
  );
}

export default PoxancumnerHashvin;