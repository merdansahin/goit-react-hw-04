import styles from './ImageCard.module.css';

export default function ImageCard({ image, onClick }) {
  const alt = image.alt_description || image.description || 'Photo';

  return (
    <div className={styles.card} onClick={onClick}>
      <img
        src={image.urls.small}
        alt={alt}
        className={styles.image}
        loading="lazy"
      />
    </div>
  );
}
