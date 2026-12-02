import floorDeJongImage from "@/assets/floor-de-jong.jpg";
import larsDonathImage from "@/assets/lars-donath.jpg";
import philipSmidsImage from "@/assets/philip-smids.jpg";
import guustBartelsImage from "@/assets/guust-bartels.jpg";
import lotteVisserImage from "@/assets/lotte-visser.jpg";
import jelmerKommerImage from "@/assets/jelmer-kommer.jpg";

export interface ConsultantInfo {
  name: string;
  image: string;
  study?: string;
  description?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  imagePosition?: string;
  imageScale?: number;
}

/**
 * Huidige consultants van Shift Innovatie.
 * Pas hier namen, beschrijvingen, foto's en contactgegevens aan.
 */
export const consultants: ConsultantInfo[] = [
  {
    name: "Jeroen Bos",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/1490bfda1764f7681dbde1e40074b6747d738674-5208x3476.jpg?rect=866,0,3476,3476&w=512&h=512",
    study: "Master Sustainable Development",
    imagePosition: "50% 35%",
    imageScale: 1.55,
    description:
      "Jeroen zit momenteel in het tweede jaar van de master Sustainable Development, gespecialiseerd in de track Energy & Materials. Binnen deze studie staat niet alleen het duurzaam ontwikkelen van energie en materiaalstromen centraal, maar ook het vaststellen van een rechtvaardige transitie naar een duurzame samenleving. Het opstellen van een concrete veranderingsstrategie die leidt tot een meetbare impact op duurzaamheids- of innovatievraagstukken staat voor hem centraal.",
    email: "j.bos@shift-innovatie.nl",
    phone: "+31 6 81156020",
    linkedin: "https://www.linkedin.com/in/jeroen-bos88/",
  },
  {
    name: "Fabian Tobben",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/76e1d7bf341290d1b91526ee0bccf2a6839eba0a-4497x3456.jpg?rect=521,0,3456,3456&w=512&h=512",
    study: "Master Earth, Surface and Water",
    imagePosition: "50% 35%",
    imageScale: 1.55,
    description:
      "Fabian studeert de master Earth, Surface and Water aan de Universiteit Utrecht. Hij is erg geïnteresseerd in het integreren van technologie in de maatschappij. Verder hoopt hij bij te kunnen dragen aan interessante vraagstukken met een creatieve blik.",
    email: "f.tobben@shift-innovatie.nl",
    phone: "+31 6 33041190",
    linkedin: "https://www.linkedin.com/in/fabian-tobben-493971266/",
  },
  {
    name: "Guust Bartels",
    image: guustBartelsImage,
    study: "Master Energy Science",
    description:
      "Guust is master student Energy Science aan de Universiteit Utrecht. Hij is erg geïnteresseerd in energiesystemen en duurzaamheid. Tijdens de studie leert hij veel over de analyse en integratie van verschillende energiesystemen. Daarnaast wil hij bijdragen aan de integratie van technische innovaties.",
    email: "g.bartels@shift-innovatie.nl",
    phone: "06-23274997",
    linkedin: "https://www.linkedin.com/in/guust-bartels/",
  },
  {
    name: "Philip Smids",
    image: philipSmidsImage,
    study: "Master Complex Systems Engineering and Management",
    description:
      "Philip is master student Complex Systems Engineering and Management aan de TU Delft, waarbinnen hij zich heeft gespecialiseerd in de transport en logistiek. Tijdens zijn bachelor heeft hij zich verder verdiept in het sociaal ondernemerschap, waarbij hij erg geïnteresseerd is in maatschappelijk verantwoord ondernemen en het opstellen van duurzame bedrijfsmodellen. Verder hoopt hij bij te dragen aan het vinden van creatieve oplossingen en uitdagende vraagstukken.",
    email: "p.smids@shift-innovatie.nl",
    phone: "+31 6 11451827",
    linkedin: "https://www.linkedin.com/in/philip-smids/",
  },
  {
    name: "Floor de Jong",
    image: floorDeJongImage,
    study: "Alumnus Natuurwetenschap & Innovatiemanagement",
    description:
      "Floor is afgestudeerd in Natuurwetenschap & Innovatiemanagement, waarbinnen hij de track energie en transport volgde en daarnaast een minor in Economics and Business Economics. Hij is geïnteresseerd in het raakvlak van duurzaamheid, technologie en ondernemerschap. Om ervaring op te doen in de sector waar zijn studie op aansluit, werkt hij momenteel bij een projectontwikkelaar van zonneparken, wat hem veel leert over duurzame energie in de praktijk. Daarna is hij van plan om nog een master te gaan volgen. Bij Shift Innovatie kijkt hij ernaar uit om bedrijven te helpen bij het oplossen van duurzame en innovatieve vraagstukken.",
    email: "f.dejong@shift-innovatie.nl",
    phone: "+31 6 80129607",
    linkedin: "https://www.linkedin.com/in/floor-de-jong-a42390239",
  },
  {
    name: "Lars Donath",
    image: larsDonathImage,
    study: "Master Energy Science",
    description:
      "Lars is masterstudent Energy Science aan de Universiteit Utrecht en combineert een bèta-achtergrond met kennis van innovatiemanagement, de energietransitie en duurzaamheid. Hij heeft een brede interesse in technologische innovatie en duurzame vraagstukken. Vanuit een analytische en oplossingsgerichte blik streeft hij ernaar zijn kennis verder te verdiepen en in te zetten om klanten te helpen bij complexe uitdagingen, met als doel het creëren van resultaat waar echt wat mee gedaan wordt.",
    email: "l.donath@shift-innovatie.nl",
    phone: "+31 6 30068167",
    linkedin: "https://www.linkedin.com/in/lars-donath-6209292b8/",
  },
  {
    name: "Lotte Visser",
    image: lotteVisserImage,
    imagePosition: "50% 20%",
    imageScale: 1.35,
    study: "Natuurwetenschap & Innovatiemanagement",
    description:
      "Lotte is een bachelor student Natuurwetenschap & Innovatiemanagement. Hierbinnen volgt zij de track life sciences en daarnaast volgt zij de minor Brains and Bodies. Zij is geïnteresseerd in het innoveren binnen de gezondheidszorg en verduurzaming op dit vlak. Ook verheugt zij zich erop haar expertise uit te breiden door actief bij te dragen aan het vinden van oplossingen voor innovatieve problemen.",
    email: "l.visser@shift-innovatie.nl",
    phone: "+31 6 44714983",
    linkedin: "https://www.linkedin.com/in/lotte-visser-240b21330/",
  },
  {
    name: "Jelmer Kommer",
    image: jelmerKommerImage,
    study: "Natuurwetenschap & Innovatiemanagement",
    description:
      "Jelmer is bachelorstudent Natuurwetenschap & Innovatiemanagement. Hierbinnen volgt hij de track Energy & Transport en daarnaast een minor in Data Science. Hij is geïnteresseerd in vraagstukken rondom duurzaamheid en energie, en de rol die innovatie en data kunnen spelen bij het oplossen hiervan. Verder kijkt hij ernaar uit om zijn kennis in de praktijk toe te passen en bij te dragen aan het oplossen van duurzame en innovatieve vraagstukken.",
    email: "j.kommer@shift-innovatie.nl",
    phone: "+31 6 15268396",
    linkedin: "https://www.linkedin.com/in/jelmer-kommer-9892013a0/",
  },
];

/**
 * Board of Advisors.
 * Pas hier namen, beschrijvingen en foto's aan.
 */
export const advisors: ConsultantInfo[] = [
  {
    name: "Paul Tuinenberg",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/07a3cfd224303d98ffbf34d6c55babc10dce5adb-286x286.jpg?w=512&h=512",
    description:
      "In 2010 was Paul tijdens zijn master Innovatiemanagement een van de oprichters van Shift Innovatie. De voornaamste drijfveer was de zoektocht naar de praktische toepasbaarheid van de geleerde innovatietheorieën. In zijn laatste jaar bij Shift Innovatie schreef hij het boek 'Innoveren kun je leren' met medevennoot Daniël Doorman. Na zijn afstuderen in 2012 besloot Paul om samen met een andere vennoot, Tijmen Altena, IDfuse op te richten. Dit bedrijf helpt wetenschappers om de vertaalslag te maken van hun onderzoekspraktijk naar de maatschappelijke praktijk. Inmiddels bedienen zij 11 van de 14 universiteiten en hebben zij meerdere producten ontwikkeld.",
  },
  {
    name: "Thomas van de Voort",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/4d1a4d679713285da8010653648da1fbca2fc48c-800x800.jpg?w=512&h=512",
    description:
      "Thomas is een PhD kandidaat bij de Universiteit Utrecht. In het recente verleden was hij onderdeel van Shift Innovatie en heeft veel ondersteund bij zorg technische vraagstukken. Hij doet onderzoek naar de regulatie, vergoeding en het innovatiesysteem van op stamcellen gebaseerde gentherapieën voor zeldzame ziektes als onderdeel van het CURE4LIFE consortium. Zijn ervaringen in de zorgsector en universiteit helpt Shift Innovatie in deze sectoren goed advies in te winnen van Thomas.",
  },
  {
    name: "Oskar Meijerink",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/387b61befb8613494e035df1be9bb3ee169bc7da-800x800.jpg?w=512&h=512",
    description:
      "Oskar is een Energy Science-alumnus, afgestudeerd op het gebied van bio-brandstoffen voor de luchtvaart. Tijdens zijn studie aan de Universiteit Utrecht, Imperial College Londen en Royal Melbourne Institute of Technology heeft hij zich gespecialiseerd in de ontwikkeling en stimulering van duurzame energie. Daarnaast was hij gedurende die periode ook consultant bij Shift Innovatie. Op dit moment is hij werkzaam bij SkyNRG als Head of Future Fuels, hier werkt hij aan de marktontwikkeling van bio-brandstoffen met een specialisatie op supply chain development. Naast zijn werk, is Oskar een fervent sporter en is hij vrijwilliger bij grote sportevenementen.",
  },
  {
    name: "Thijs van Hasselt",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/2c4b624cecdd36a5a1a42c5f7848b73df2ba5ab6-800x800.jpg?w=512&h=512",
    description:
      "Thijs heeft een achtergrond in innovatie- en marketingmanagement en is met name geïnteresseerd in nieuwe technologieën en het vermarkten hiervan. Hij heeft meerdere ondernemingen en een stichting op zijn naam staan en is tevens mede-oprichter van Shift Innovatie. Tegenwoordig werkt hij als Head of Marketing bij LessonUp. Met zijn ondernemersgeest en kennis van marketing ondersteunt Thijs het team van Shift Innovatie waar nodig.",
  },
  {
    name: "Jan-Willem Potse",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/8e12eb2a26bf40071cca1ad4abeb570e62fda7d1-775x775.jpg?w=512&h=512",
    description:
      "Jan-Willem is als adviseur Duurzame Leefomgeving en Mobiliteit bij AT Osborne actief bezig met complexe problemen in de leefomgeving en in het samenbrengen van betrokken partijen. Hierin is hij actief bij SmartWayz.NL en de Nationale Krachtenbundeling Automatisch Openbaar Vervoer. Zijn ervaring in mobiliteit en in combinatie met duurzaamheid is een belangrijke factor voor Shift Innovatie om hem als adviseur te hebben!",
  },
  {
    name: "Stijn Maatman",
    image:
      "https://cdn.sanity.io/images/mwby6hwm/production/9927ac5832090817ccb56bb15ff2f4f63c62d9e6-800x800.jpg?w=512&h=512",
    description:
      "Als energie-ontwikkelaar bij Nuna energy is Stijn bezig met het implementeren van data- en softwareoplossingen voor een toekomstbestendige leefwereld. Door zijn ervaringen in de energie sector bij ook o.a. Energiepartners en Arcadis | Over Morgen, kan hij ons adviseren op het gebied van energie transitie en duurzaamheid.",
  },
];
