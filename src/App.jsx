import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';

import SearchBar from './components/SearchBar/SearchBar';
import ImageGallery from './components/ImageGallery/ImageGallery';
import Loader from './components/Loader/Loader';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn';
import ImageModal from './components/ImageModal/ImageModal';

import { searchImages } from './api/unsplash';
import styles from './App.module.css';

function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [images, setImages] = useState([]);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!query) return;

    async function fetchImages() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await searchImages(query, page);

        setImages((prev) =>
          page === 1 ? data.results : [...prev, ...data.results],
        );
        setTotalPages(data.total_pages);
      } catch (err) {
        console.error(err);
        setError('Something went wrong. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchImages();
  }, [query, page]);

  const handleSearchSubmit = (newQuery) => {
    if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
    setImages([]);
    setTotalPages(0);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const canLoadMore =
    images.length > 0 && !isLoading && page < totalPages && !error;

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSearchSubmit} />

      {error && <ErrorMessage message={error} />}

      <ImageGallery images={images} onImageClick={handleImageClick} />

      {isLoading && <Loader />}

      {canLoadMore && <LoadMoreBtn onClick={handleLoadMore} />}

      <ImageModal image={selectedImage} onClose={handleCloseModal} />

      <Toaster position="top-right" />
    </div>
  );
}

export default App;
