
function SongCard({ song }) {
  return (
    <div className="song-card">
      <div className="song-icon">♫</div>

      <div className="song-info">
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
      </div>

      <a
        href={song.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="listen-btn"
      >
        Listen ↗
      </a>
    </div>
  )
}

export default SongCard
