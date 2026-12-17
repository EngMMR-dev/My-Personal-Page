import { Language } from './content';

export interface Photo {
  src: string;
  thumbnail?: { src: string; aspectRatio: string };
  caption: string;
}
type PhotoDefinition = Omit<Photo, 'caption'> & { caption: Record<Language, string> };
const gallery: Record<string, PhotoDefinition[]> = {
  renovation: [
    { src: 'skills/basf-renovation.webp', caption: { pt: 'Na sala que reformei na BASF', en: 'In the office I renovated at BASF', es: 'En la oficina que renové en BASF' } }
  ],
  excel: [
    { src: 'skills/vba.png', caption: { pt: 'Cálculo de raízes em VBA', en: 'Root finding in VBA', es: 'Cálculo de raíces en VBA' } }
  ],
  powerbi: [
    { src: 'integrations/power-bi.svg', caption: { pt: 'Power BI', en: 'Power BI', es: 'Power BI' } }
  ],
  powerplatform: [
    { src: 'integrations/power-apps.svg', caption: { pt: 'Power Apps', en: 'Power Apps', es: 'Power Apps' } },
    { src: 'integrations/power-automate.svg', caption: { pt: 'Power Automate', en: 'Power Automate', es: 'Power Automate' } },
    { src: 'integrations/microsoft-dataverse.svg', caption: { pt: 'Dataverse', en: 'Dataverse', es: 'Dataverse' } }
  ],
  office: [
    { src: 'skills/office.png', caption: { pt: 'Microsoft Office', en: 'Microsoft Office', es: 'Microsoft Office' } }
  ],
  adobe: [
    { src: 'skills/adobe.png', caption: { pt: 'Aplicativos Adobe', en: 'Adobe apps', es: 'Aplicaciones Adobe' } }
  ],
  linux: [
    { src: 'skills/linux.png', caption: { pt: 'Meu ambiente no Arch Linux', en: 'My Arch Linux desktop', es: 'Mi escritorio de Arch Linux' } }
  ],
  fusion: [
    { src: 'skills/fusion360.jpg', caption: { pt: 'Modelo de aeronave no Fusion 360', en: 'Aircraft model in Fusion 360', es: 'Modelo de aeronave en Fusion 360' } }
  ],
  basf: [
    { src: 'gallery/basf-plant.jpg', caption: { pt: 'Unidade industrial da BASF', en: 'BASF industrial site', es: 'Planta industrial de BASF' } },
    {
      src: 'gallery/basf-office.webp',
      thumbnail: { src: 'gallery/basf-office-thumb.webp', aspectRatio: '4 / 3' },
      caption: {
        pt: 'No escritório que reformei na BASF',
        en: 'In the office I renovated at BASF',
        es: 'En la oficina que renové en BASF'
      }
    },
    {
      src: 'gallery/Estação BASF prototipo e codigo.png',
      caption: {
        pt: 'Protótipo de consulta às fichas de segurança',
        en: 'Safety data sheet lookup prototype',
        es: 'Prototipo de consulta de fichas de seguridad'
      }
    }
  ],
  drones: [
    { src: 'gallery/sky-f450.jpg', caption: { pt: 'F450 em voo', en: 'F450 in flight', es: 'F450 en vuelo' } },
    { src: 'gallery/sky-pilot.jpg', caption: { pt: 'Pilotando o drone', en: 'Piloting the drone', es: 'Pilotando el dron' } },
    { src: 'gallery/sky-workshop.jpg', caption: { pt: 'Workshop', en: 'Workshop', es: 'Workshop' } }
  ],
  research: [
    { src: 'gallery/congress-presentation.jpg', caption: { pt: 'Apresentação no congresso', en: 'Conference presentation', es: 'Presentación en el congreso' } },
    { src: 'gallery/congress-poster.jpg', caption: { pt: 'Eu com o pôster do congresso', en: 'With my conference poster', es: 'Con mi póster del congreso' } }
  ],
  oxiteno: [
    { src: 'gallery/oxiteno.jpg', caption: { pt: 'Durante meu estágio na Oxiteno', en: 'During my internship at Oxiteno', es: 'Durante mis prácticas en Oxiteno' } }
  ]
};

export const galleryControls = {
  pt: { close: 'Fechar', previous: 'Foto anterior', next: 'Próxima foto' },
  en: { close: 'Close', previous: 'Previous photo', next: 'Next photo' },
  es: { close: 'Cerrar', previous: 'Foto anterior', next: 'Foto siguiente' }
};
export function getPhotos(group: string, language: Language): Photo[] {
  return (gallery[group] ?? []).map(photo => ({ ...photo, caption: photo.caption[language] }));
}
