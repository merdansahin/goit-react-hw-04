import Modal from 'react-modal';
import styles from './ImageModal.module.css';

Modal.setAppElement('#root');

export default function ImageModal({ image, onClose }) {
  const isOpen = Boolean(image);

  if (!isOpen) return null;

  const alt = image.alt_description || image.description || 'Photo';
  const userName = image.user?.name;
  const likes = image.likes;
  const description = image.description || image.alt_description;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName={styles.overlay}
      className={styles.content}
    >
      <button type="button" onClick={onClose} className={styles.closeBtn}>
        ✕
      </button>
      <img src={image.urls.regular} alt={alt} className={styles.image} />

      <div className={styles.info}>
        {userName && <p>Author: {userName}</p>}
        {likes != null && <p>Likes: {likes}</p>}
        {description && <p>{description}</p>}
      </div>
    </Modal>
  );
}
