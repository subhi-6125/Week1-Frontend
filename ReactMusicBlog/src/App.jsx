
import { useState, useRef } from 'react'
import posts from './data/posts.json'
import songs from './data/songs.json'

import PostCard from './components/PostCard'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import SongCard from './components/SongCard'

import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedArtist, setSelectedArtist] = useState('All')

  const musicSectionRef = useRef(null)

  const filteredPosts = posts.filter((post) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      post.artist.toLowerCase().includes(search) ||
      post.song.toLowerCase().includes(search) ||
      post.album.toLowerCase().includes(search) ||
      post.title.toLowerCase().includes(search)

    const matchesCategory =
      selectedCategory === 'All' ||
      post.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const handleArtistClick = (artist) => {
    setSelectedArtist(artist)

    setTimeout(() => {
      musicSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }, 100)
  }

  const filteredSongs =
    selectedArtist === 'All'
      ? songs
      : songs.filter(
          (song) =>
            song.artist.trim().toLowerCase() ===
            selectedArtist.trim().toLowerCase()
        )

  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">
          <span className="logo-icon">♫</span>
          BEHIND THE BEAT<span>.</span>
        </h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#artists">Artists</a>
          <a href="#stories">Music Stories</a>
          <a href="#music">Music</a>
          <a href="#reviews">Reviews</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">MUSIC • ARTISTS • STORIES</p>

            <h1>
              Every Artist<br />
              Has a <span>Story.</span>
            </h1>

            <p className="hero-description">
              Discover the people, sounds and stories behind
              the music you love.
            </p>

            <a href="#stories" className="explore-btn">
              Explore Stories →
            </a>
          </div>

          <div className="hero-visual">
            <div className="vinyl">
              <div className="vinyl-center">BTB</div>
            </div>

            <div className="artist-collage">
              <img
                className="artist-main"
                src="/images/artists/anirudh.jpg"
                alt="Anirudh Ravichander"
              />

              <img
                className="artist-left"
                src="/images/artists/sai.jpeg"
                alt="Sai Abhyankkar"
              />

              <img
                className="artist-right"
                src="/images/artists/gv.jpg"
                alt="G V Prakash Kumar"
              />
            </div>

            <span className="music-note note-one">♪</span>
            <span className="music-note note-two">♫</span>
          </div>
        </section>

        <section className="intro" id="artists">
          <p className="section-label">WELCOME TO OUR WORLD</p>
          <h2>More Than Just Music.</h2>

          <p>
            From legendary voices to rising stars, explore
            the creativity and stories that bring music to life.
          </p>
        </section>

        <section className="stories" id="stories">
          <div className="section-heading">
            <div>
              <p className="section-label">DISCOVER</p>
              <h2>Latest Stories</h2>
            </div>

            <span>Explore the world of music</span>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="posts-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="story-clickable"
                  role="button"
                  tabIndex={0}
                  onClick={() => handleArtistClick(post.artist)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleArtistClick(post.artist)
                    }
                  }}
                  title={`View ${post.artist} songs`}
                >
                  <PostCard post={post} />
                </div>
              ))
            ) : (
              <p className="no-results">
                No music stories found. Try another search.
              </p>
            )}
          </div>
        </section>

        <section
          className="music-section"
          id="music"
          ref={musicSectionRef}
        >
          <div className="section-heading">
            <div>
              <p className="section-label">YOUR MUSIC SPACE</p>
              <h2>
                {selectedArtist === 'All'
                  ? 'Songs We Love.'
                  : `${selectedArtist} Songs.`}
              </h2>
            </div>

            <span>
              {selectedArtist === 'All'
                ? 'Listen to your favourites'
                : `Songs by ${selectedArtist}`}
            </span>
          </div>

          <button
            className="all-songs-btn"
            onClick={() => setSelectedArtist('All')}
          >
            All Songs
          </button>

          <div className="songs-grid">
            {filteredSongs.length > 0 ? (
              filteredSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))
            ) : (
              <p className="no-results">
                No songs found for this artist.
              </p>
            )}
          </div>
        </section>
      </main>

      <footer id="reviews">
        <h2>BEHIND THE BEAT.</h2>
        <p>Every Artist Has a Story.</p>
        <p>© 2026 Behind The Beat. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
