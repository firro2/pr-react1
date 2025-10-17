import './Boximg3.css';

const images = [
  "/images/pic1.jpg",
  "/images/pic2.jpg",
  "/images/pic3.jpg",
  // добавьте свои пути
];

function TopMod({ TopMod }) {
  // Возвращаем строку или пустую строку
  return TopMod === true ? 'TopMod' : '';
}

function ImageGallery({ imagePaths, modClass }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {imagePaths.map((path, index) => (
        <img
          key={index}
          src={path}
          className={`Boximg3__img Boximg3__img${index + 1}`}
        />
      ))}
    </div>
  );
}

function Boximg3({ TopMod }) {
  const modClass = TopMod === true ? 'TopMod' : '';

  return (
    <div className={`Boximg3 ${modClass}`}>
      <ImageGallery imagePaths={images} />
    </div>
  );
}

export default Boximg3;