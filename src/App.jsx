import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Glxavor from './pages/Glxavor';
import Cards from './pages/Cards';
import Hashivner from './pages/Hashivner';
import Login from './pages/Login';
import Poxancumner from './pages/Poxancumner';
import Tvayin from './pages/Tvayin';
import Varker from './pages/Varker';
import Xnayoxutyuner from './pages/Xnayoxutyuner';
import './App.css';

export default function App() {
  const headerData = {
    logoUrl:
      'https://ameriabank.am/Portals/0/Logo/Ameriabank%20green.svg?ver=2020-06-23-132200-427',
    segments: [
      { label: 'ԱՆՀԱՏՆԵՐԻՆ', path: '/', active: true },
      { label: 'ԲԻԶՆԵՍԻՆ', path: '/', active: false },
      { label: 'ՆԵՐԴՐՈՒՄԱՅԻՆ', path: '/', active: false },
    ],
    phone: '+374 10 56 11 11',
    phoneHref: 'tel:+37410561111',
    language: 'ՀԱՅ',
    navLinks: [
      { label: 'Քարտեր', path: '/cards' },
      { label: 'Վարկեր', path: '/varker' },
      { label: 'Հաշիվներ', path: '/hashivner' },
      { label: 'Փոխանցումներ', path: '/poxancumner' },
      { label: 'Խնայողություններ', path: '/xnayoxutyuner' },
      { label: 'Թվային', path: '/tvayin' },
    ],
    onlineBtnText: 'Օնլայն բանկինգ',
    onlineBtnPath: '/login',
  };

  const footerData = {
    feedbackText: 'Ասա կարծիքդ',
    greeting: 'Հարգելի՛ օգտատեր,',
    disclaimer:
      'Կայքի որևէ տեղեկության վերաբերյալ տարբեր լեզուներում անհամապատասխանության, ինչպես նաև ռուսերեն և անգլերեն տեքստերում ոչ ամբողջական նյութ տեսնելու դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով։',
    columns: [
      {
        title: 'Հիմնական',
        links: [
          'Բանկի մասին',
          'Բանկի հիմնական ձեռքբերումները',
          'Հաշվետվություններ',
          'Էական փաստեր',
          'Էթիկայի կանոններ',
          'Բանկի ղեկավարները',
          'Կորպորատիվ կառավարում',
          'Նշանակալից մասնակցություն ունեցող անձինք',
          'Մասնաճյուղեր և բանկոմատներ',
          'Բաժնետերեր և ներդրողներ',
          'Բանկի կառուցվածքը',
          'Ամերիա Օգնական',
          'Հետադարձ կապ',
        ],
      },
      {
        title: 'Այլ տեղեկատվություն',
        links: [
          'Նորություններ',
          'Բլոգ',
          'ԿՍՊ (CSR)',
          'Համագործակցության առաջարկ',
          'Ավելին',
          'Բանկի կողմից օտարվող գույք',
          'Գնումներ',
          'Իրավական ակտեր',
          'Հիմնական նոստրո հաշիվներ',
          'Հաճախորդների իրավունքները',
          'Կարծիքի/բողոքի օնլայն հայտ',
          'Ապահովագրական ընկերությունների ցանկ',
          'Համագործակցող գնահատող ընկերությունների ցանկ',
          'Օգտակար հղումներ',
          'Ֆինանսական անվտանգության խորհուրդներ',
          'Stop գործիքներ',
        ],
      },
      {
        title: 'Աշխատանք',
        links: [
          'Ամերիա թիմ',
          'Ինչու մեզ հետ',
          'Երիտասարդներին',
          'Ամերիա սերունդ',
          'Աշխատատեղեր',
        ],
      },
    ],
    contacts: {
      addressTitle: 'ԳԼԽԱՄԱՍԱՅԻՆ ԳՐԱՍԵՆՅԱԿ',
      addressValue: 'Վազգեն Սարգսյան 2, Երևան 0010, ՀՀ',
      phoneTitle: 'Հեռախոսահամար ՝',
      phoneValue: '(+37410) 56 11 11 կամ (+37412) 561111',
      email: 'info@ameriabank.am',
    },
    chatBubbleText: 'Հարցեր ունե՞ս',
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header
          logoUrl={headerData.logoUrl}
          segments={headerData.segments}
          phone={headerData.phone}
          phoneHref={headerData.phoneHref}
          language={headerData.language}
          navLinks={headerData.navLinks}
          onlineBtnText={headerData.onlineBtnText}
          onlineBtnPath={headerData.onlineBtnPath}
        />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Cards />} />
            <Route path="/glxavor" element={<Glxavor />} />
            <Route path="/cards" element={<Cards />} />
            <Route path="/hashivner" element={<Hashivner />} />
            <Route path="/login" element={<Login />} />
            <Route path="/poxancumner" element={<Poxancumner />} />
            <Route path="/tvayin" element={<Tvayin />} />
            <Route path="/varker" element={<Varker />} />
            <Route path="/xnayoxutyuner" element={<Xnayoxutyuner />} />
          </Routes>
        </main>
        <Footer
          feedbackText={footerData.feedbackText}
          greeting={footerData.greeting}
          disclaimer={footerData.disclaimer}
          columns={footerData.columns}
          contacts={footerData.contacts}
          chatBubbleText={footerData.chatBubbleText}
        />
      </div>
    </BrowserRouter>
  );
}