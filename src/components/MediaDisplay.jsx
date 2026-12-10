const MediaDisplay = ({ media }) => {
  return (
    <div className="media-display">
      {media.type === 'image' && <img src={media.src} alt={media.alt} />}
      {media.type === 'video' && (
        <video controls>
          <source src={media.src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
};

export default MediaDisplay;