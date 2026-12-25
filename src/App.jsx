
import { useState } from "react";
import "./index.css";

const songs = [
  { id: 1, title: "Mockingbird", artist: "Eminem", color: "cover1", duration: "4:10", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "Starboy", artist: "The Weeknd", color: "cover2", duration: "3:50", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "Another Love", artist: "Tom Odell", color: "cover3", duration: "4:04", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { id: 4, title: "Believer", artist: "Imagine Dragons", color: "cover4", duration: "3:24", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { id: 5, title: "Blinding Lights", artist: "The Weeknd", color: "cover5", duration: "3:20", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { id: 6, title: "Lovely", artist: "Billie Eilish", color: "cover6", duration: "3:21", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
];

const playlists = [
  { title: "Моя волна", desc: "Музыка под твоё настроение", color: "gradient1", icon: "〰" },
  { title: "Премьера", desc: "Свежие музыкальные релизы", color: "gradient2", icon: "✦" },
  { title: "Топ чарта", desc: "Самые популярные треки", color: "gradient3", icon: "♛" },
  { title: "Для души", desc: "Спокойная музыка", color: "gradient4", icon: "☾" },
];

function App() {
  const [current, setCurrent] = useState(songs[0]);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Все");
  const [page, setPage] = useState("Главная");

  const filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "Все" ||
      (filter === "Избранное" && liked.includes(song.id));

    return matchesSearch && matchesFilter;
  });

  const playSong = (song) => {
    if (current.id === song.id) {
      setPlaying(!playing);
    } else {
      setCurrent(song);
      setPlaying(true);
    }
  };

  const nextSong = () => {
    const index = songs.findIndex((song) => song.id === current.id);
    setCurrent(songs[(index + 1) % songs.length]);
    setPlaying(true);
  };

  const previousSong = () => {
    const index = songs.findIndex((song) => song.id === current.id);
    setCurrent(songs[(index - 1 + songs.length) % songs.length]);
    setPlaying(true);
  };

  const toggleLike = (id) => {
    setLiked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">Я</span>
          <span>music</span>
        </div>

        <div className="side-label">МЕНЮ</div>

        {[
          ["⌂", "Главная"],
          ["◉", "Моя волна"],
          ["▤", "Подкасты"],
          ["♡", "Коллекция"],
        ].map(([icon, name]) => (
          <button
            key={name}
            className={`nav-item ${page === name ? "active" : ""}`}
            onClick={() => {
              setPage(name);
              if (name === "Коллекция") setFilter("Избранное");
              else setFilter("Все");
            }}
          >
            <span>{icon}</span>
            {name}
          </button>
        ))}

        <div className="side-label playlist-label">МОИ ПЛЕЙЛИСТЫ</div>
        <button className="nav-item" onClick={() => setFilter("Избранное")}>
          <span>♡</span> Любимые треки
        </button>
        <button className="nav-item" onClick={() => setFilter("Все")}>
          <span>＋</span> Создать плейлист
        </button>

        <div className="sidebar-bottom">
          <div className="premium-card">
            <div className="premium-star">✦</div>
            <h3>Слушай без границ</h3>
            <p>Открой для себя ещё больше музыки</p>
            <button onClick={() => alert("Это демонстрационный проект!")}>
              Подробнее
            </button>
          </div>
          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <b>Music User</b>
              <small>Мой аккаунт</small>
            </div>
            <span>•••</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="history-buttons">
            <button onClick={() => setPage("Главная")}>‹</button>
            <button onClick={() => setPage("Главная")}>›</button>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              placeholder="Трек, альбом, исполнитель..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage("Поиск");
              }}
            />
            {search && (
              <button onClick={() => setSearch("")}>✕</button>
            )}
          </div>

          <button className="login-btn">Войти</button>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <p className="date-label">ТВОЯ МУЗЫКА — ТВОИ ПРАВИЛА</p>
              <h1>
                {page === "Главная" ? "Слушай своё." : page}
                <br />
                <span>Чувствуй больше.</span>
              </h1>
              <p className="welcome-desc">
                Музыка для каждого момента твоей жизни.
              </p>
            </div>
            <div className="welcome-art">
              <div className="art-circle">♫</div>
              <div className="art-orbit orbit-one"></div>
              <div className="art-orbit orbit-two"></div>
            </div>
          </div>

          <div className="filter-tabs">
            {["Все", "Избранное", "Новинки", "Популярное"].map((item) => (
              <button
                key={item}
                className={filter === item ? "selected" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {page !== "Поиск" && (
            <>
              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Тебе понравится</h2>
                    <p>Подборки специально для тебя</p>
                  </div>
                  <button className="more-btn">Все подборки →</button>
                </div>

                <div className="playlist-grid">
                  {playlists.map((playlist, index) => (
                    <div
                      className="playlist-card"
                      key={playlist.title}
                      onClick={() => {
                        setCurrent(songs[index]);
                        setPlaying(true);
                      }}
                    >
                      <div className={`playlist-art ${playlist.color}`}>
                        <span>{playlist.icon}</span>
                        <button className="card-play">▶</button>
                      </div>
                      <h3>{playlist.title}</h3>
                      <p>{playlist.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Популярные треки</h2>
                    <p>То, что сейчас слушают</p>
                  </div>
                  <button className="more-btn">Смотреть всё →</button>
                </div>
              </section>
            </>
          )}

          <section className="tracks">
            {page === "Поиск" && (
              <h2 className="search-title">Результаты поиска</h2>
            )}

            {filteredSongs.length === 0 ? (
              <div className="empty">
                <span>♫</span>
                <h3>Ничего не найдено</h3>
                <p>Попробуй изменить поисковый запрос.</p>
              </div>
            ) : (
              filteredSongs.map((song, index) => (
                <div
                  className={`track-row ${current.id === song.id ? "current-track" : ""}`}
                  key={song.id}
                >
                  <span className="track-number">
                    {current.id === song.id && playing ? "♫" : index + 1}
                  </span>

                  <div className={`track-cover ${song.color}`}>
                    <span>♫</span>
                  </div>

                  <div className="track-info">
                    <b>{song.title}</b>
                    <span>{song.artist}</span>
                  </div>

                  <button
                    className={`like-btn ${liked.includes(song.id) ? "liked" : ""}`}
                    onClick={() => toggleLike(song.id)}
                  >
                    {liked.includes(song.id) ? "♥" : "♡"}
                  </button>

                  <span className="duration">{song.duration}</span>

                  <button
                    className="track-play"
                    onClick={() => playSong(song)}
                  >
                    {current.id === song.id && playing ? "Ⅱ" : "▶"}
                  </button>
                </div>
              ))
            )}
          </section>

          <footer className="footer">
            <span>♫ YOUR MUSIC SPACE</span>
            <span>Made with React + Vite</span>
          </footer>
        </div>
      </main>

      <Player
        current={current}
        playing={playing}
        setPlaying={setPlaying}
        nextSong={nextSong}
        previousSong={previousSong}
        liked={liked}
        toggleLike={toggleLike}
      />
    </div>
  );
}

function Player({
  current,
  playing,
  setPlaying,
  nextSong,
  previousSong,
  liked,
  toggleLike,
}) {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);

  return (
    <div className="player">
      <audio
        key={current.id}
        src={current.audio}
        autoPlay={playing}
        onTimeUpdate={(e) => {
          if (e.currentTarget.duration) {
            setProgress(
              (e.currentTarget.currentTime / e.currentTarget.duration) * 100
            );
          }
        }}
        onEnded={nextSong}
        ref={(audio) => {
          if (audio) {
            audio.volume = volume / 100;
            if (playing && audio.paused) audio.play().catch(() => {});
            if (!playing && !audio.paused) audio.pause();
          }
        }}
        id="music-audio"
      />

      <div className="player-song">
        <div className={`player-cover ${current.color}`}>♫</div>
        <div className="player-info">
          <b>{current.title}</b>
          <span>{current.artist}</span>
        </div>
        <button
          className={`like-btn ${liked.includes(current.id) ? "liked" : ""}`}
          onClick={() => toggleLike(current.id)}
        >
          {liked.includes(current.id) ? "♥" : "♡"}
        </button>
      </div>

      <div className="player-center">
        <div className="controls">
          <button className="shuffle">⤨</button>
          <button onClick={previousSong}>◀◀</button>
          <button
            className="main-play"
            onClick={() => setPlaying(!playing)}
          >
            {playing ? "Ⅱ" : "▶"}
          </button>
          <button onClick={nextSong}>▶▶</button>
          <button className="shuffle">↻</button>
        </div>
        <div className="progress-area">
          <span>♪</span>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => {
              const audio = document.getElementById("music-audio");
              if (audio && audio.duration) {
                audio.currentTime =
                  (Number(e.target.value) / 100) * audio.duration;
                setProgress(Number(e.target.value));
              }
            }}
            style={{ "--progress": `${progress}%` }}
          />
          <span>{current.duration}</span>
        </div>
      </div>

      <div className="player-right">
        <span>♫</span>
        <span>▣</span>
        <span>🔊</span>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default App;
