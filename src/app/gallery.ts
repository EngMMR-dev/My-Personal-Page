import { Language } from './content';

export interface Photo {
  src: string;
  caption: string;
}
type PhotoDefinition = { src: string; caption: Record<Language, string> };
const gallery: Record<string, PhotoDefinition[]> = {
  basf: [
    { src: 'gallery/basf-plant.jpg', caption: { pt: 'Unidade industrial da BASF', en: 'BASF industrial site', es: 'Planta industrial de BASF' } },
    { src: 'gallery/basf-field.jpg', caption: { pt: 'Eu em uma fazenda da BASF', en: 'Visiting a BASF farm', es: 'En una finca de BASF' } },
    { src: 'gallery/basf-cotton.jpg', caption: { pt: 'Algodão em campo', en: 'Cotton in the field', es: 'Algodón en el campo' } }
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
  return (gallery[group] ?? []).map(photo => ({ src: photo.src, caption: photo.caption[language] }));
}
