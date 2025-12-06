import { RotatingLines } from 'react-loader-spinner';
import styles from './Loader.module.css';

export default function Loader() {
  return (
    <div className={styles.wrapper}>
      <RotatingLines width="60" />
    </div>
  );
}
