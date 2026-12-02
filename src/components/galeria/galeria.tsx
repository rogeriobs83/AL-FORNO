

import Styles from './galeria.module.scss';
import Slide from '../../components/slide/slide';

const galleryImages = import.meta.glob('../../assets/Gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});


export default function Galeria() {
  const gallery = Object.values(galleryImages) as string[];

  return (
    <div className={Styles.container}>
      <h2>Our Gallery</h2>
      <div className={Styles.grid}>
        {gallery.map((image, index) => (
          <div key={index} className={Styles.card}>
            <img src={image} alt={`Gallery Image ${index + 1}`} className={Styles.image} />
            <Slide />
          </div>
        ))}
      </div>
      <h2>Our Gallery</h2>
    </div>
  );
}
