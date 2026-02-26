import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  const [language, setLanguage] = useState('sl'); // 'sl' for Slovenian, 'en' for English

  const toggleLanguage = () => {
    setLanguage(language === 'sl' ? 'en' : 'sl');
  };

  const content = {
    sl: {
      title: 'Pravilnik o zasebnosti',
      lastUpdated: 'Nazadnje posodobljeno: Februar 2026',
      backToHome: 'Nazaj na domačo stran',
      sectionTitle: 'Politika zasebnosti za aplikacijo Setveni koledar',
      sections: [
        {
          title: '1. Splošno',
          content: [
            'Ta politika zasebnosti pojasnjuje zbiranje in uporabo podatkov v aplikaciji Setveni koledar. Upravljavec podatkov je Enej Licina.'
          ]
        },
        {
          title: '2. Zbiranje osebnih podatkov',
          content: [
            'Aplikacija Setveni koledar ne zbira, ne shranjuje in ne posreduje nobenih osebnih podatkov uporabnikov (kot so ime, e-pošta ali telefonska številka) na zunanje strežnike. Vsi procesi in podatki se obdelujejo izključno lokalno na vaši mobilni napravi.'
          ]
        },
        {
          title: '3. Tehnični podatki in dovoljenja',
          content: [
            'Aplikacija lahko za svoje delovanje potrebuje naslednja dovoljenja:',
            'Lokalna shramba: Za shranjevanje nastavitev aplikacije na napravi.',
            'Obvestila: Za opomnike o ugodnih časih setve, če jih uporabnik omogoči.',
            'Lokacija: Aplikacija ne zbira natančnih podatkov o lokaciji.'
          ]
        },
        {
          title: '4. Analitika',
          content: [
            'Aplikacija lahko zbira anonimizirane podatke o uporabi (npr. pogostost uporabe določenih funkcij) z namenom izboljšave uporabniške izkušnje, vendar ti podatki niso povezljivi z določenim uporabnikom.'
          ]
        },
        {
          title: '5. Vaše pravice',
          content: [
            'Ker ne zbiramo vaših osebnih podatkov, pravice do vpogleda ali izbrisa niso relevantne za vsebine na strežnikih. Uporabnik lahko kadarkoli izbriše vse lokalne podatke tako, da odstrani aplikacijo z naprave.'
          ]
        }
      ]
    },
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: February 2026',
      backToHome: 'Back to Home',
      sectionTitle: 'Privacy Policy for the Setveni koledar application',
      sections: [
        {
          title: '1. General',
          content: [
            'This privacy policy explains the collection and use of data in the Setveni koledar application. The data controller is Enej Licina.'
          ]
        },
        {
          title: '2. Collection of personal data',
          content: [
            'The Setveni koledar application does not collect, store or transmit any personal data of users (such as name, email or phone number) to external servers. All processing and data are handled exclusively locally on your mobile device.'
          ]
        },
        {
          title: '3. Technical data and permissions',
          content: [
            'The application may require the following permissions for its operation:',
            'Local storage: For storing application settings on the device.',
            'Notifications: For reminders about favourable sowing times, if the user enables them.',
            'Location: The application does not collect precise location data.'
          ]
        },
        {
          title: '4. Analytics',
          content: [
            'The application may collect anonymised usage data (e.g. frequency of use of certain features) for the purpose of improving the user experience; however, this data is not linked to a specific user.'
          ]
        },
        {
          title: '5. Your rights',
          content: [
            'Since we do not collect your personal data, rights of access or erasure are not relevant for content on servers. The user can delete all local data at any time by removing the application from the device.'
          ]
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="privacy-policy">
      <div className="container">
        <div className="header">
          <Link to="/" className="back-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"/>
            </svg>
            {currentContent.backToHome}
          </Link>

          <div className="language-toggle">
            <button
              onClick={toggleLanguage}
              className={`flag-button ${language === 'sl' ? 'active' : ''}`}
              title="Slovenian"
            >
              🇸🇮
            </button>
            <button
              onClick={toggleLanguage}
              className={`flag-button ${language === 'en' ? 'active' : ''}`}
              title="English"
            >
              🇬🇧
            </button>
          </div>
        </div>

        <h1>{currentContent.title}</h1>
        <p className="last-updated">{currentContent.lastUpdated}</p>
        <p className="section-intro">{currentContent.sectionTitle}</p>

        <div className="content">
          {currentContent.sections.map((section, index) => (
            <section key={index}>
              <h2>{section.title}</h2>
              {section.content.map((text, textIndex) => (
                <p key={textIndex}>{text}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
