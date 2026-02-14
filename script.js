 // DOM Elements
        const audio = document.getElementById('audio');
        const playBtn = document.getElementById('playBtn');
        const playIcon = document.getElementById('playIcon');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const repeatBtn = document.getElementById('repeatBtn');
        const shuffleBtn = document.getElementById('shuffleBtn');
        const progressWrapper = document.getElementById('progressWrapper');
        const progressBar = document.getElementById('progressBar');
        const currentTimeEl = document.getElementById('currentTime');
        const totalTimeEl = document.getElementById('totalTime');
        const albumArt = document.getElementById('albumArt');
        const albumImage = document.getElementById('albumImage');
        const songTitle = document.getElementById('songTitle');
        const songArtist = document.getElementById('songArtist');
        const playlistBtn = document.getElementById('playlistBtn');
        const settingsBtn = document.getElementById('settingsBtn');

        // State
        let isPlaying = false;
        let isRepeat = false;
        let isShuffle = false;
        let currentSongIndex = 0;

        // Playlist
        const playlist = [
            {
                title: 'Electric Dreams',
                artist: 'Synthwave Collective',
                cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
                src: ''
            },
            {
                title: 'Neon Nights',
                artist: 'Retro Wave',
                cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
                src: ''
            },
            {
                title: 'Cosmic Journey',
                artist: 'Space Odyssey',
                cover: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&h=400&fit=crop',
                src: ''
            }
        ];

        // Fake Progress Animation
        let fakeProgress = 0;
        let fakeInterval = null;
        const fakeDuration = 225; // 3:45 in seconds

        function startFakeProgress() {
            stopFakeProgress();
            fakeInterval = setInterval(() => {
                if (fakeProgress < fakeDuration) {
                    fakeProgress++;
                    const progressPercent = (fakeProgress / fakeDuration) * 100;
                    progressBar.style.width = `${progressPercent}%`;
                    currentTimeEl.textContent = formatTime(fakeProgress);
                } else {
                    fakeProgress = 0;
                    if (!isRepeat) {
                        playNext();
                    }
                }
            }, 1000);
        }

        function stopFakeProgress() {
            if (fakeInterval) {
                clearInterval(fakeInterval);
                fakeInterval = null;
            }
        }

        // Initialize
        function init() {
            loadSong(currentSongIndex);

            // Event Listeners
            playBtn.addEventListener('click', togglePlay);
            prevBtn.addEventListener('click', playPrevious);
            nextBtn.addEventListener('click', playNext);
            repeatBtn.addEventListener('click', toggleRepeat);
            shuffleBtn.addEventListener('click', toggleShuffle);
            audio.addEventListener('timeupdate', updateProgress);
            audio.addEventListener('loadedmetadata', updateTotalTime);
            audio.addEventListener('ended', handleSongEnd);
            progressWrapper.addEventListener('click', seek);

            // Header buttons
            playlistBtn.addEventListener('click', () => {
                animateButton(playlistBtn);
            });

            settingsBtn.addEventListener('click', () => {
                animateButton(settingsBtn, 'rotate');
            });

            // Keyboard controls
            document.addEventListener('keydown', handleKeyboard);
        }

        // Load Song
        function loadSong(index) {
            const song = playlist[index];
            audio.src = song.src;
            songTitle.textContent = song.title;
            songArtist.textContent = song.artist;
            albumImage.src = song.cover;

            // Reset progress
            progressBar.style.width = '0%';
            currentTimeEl.textContent = '0:00';
        }

        // Toggle Play/Pause
        function togglePlay() {
            if (isPlaying) {
                pauseSong();
            } else {
                playSong();
            }
        }

        // Play Song
        function playSong() {
            isPlaying = true;
            playIcon.className = 'fas fa-pause';
            playBtn.classList.add('playing');
            albumArt.classList.add('playing');
            startFakeProgress();
        }

        // Pause Song
        function pauseSong() {
            isPlaying = false;
            playIcon.className = 'fas fa-play';
            playBtn.classList.remove('playing');
            albumArt.classList.remove('playing');
            stopFakeProgress();
        }

        // Play Previous
        function playPrevious() {
            currentSongIndex--;
            if (currentSongIndex < 0) {
                currentSongIndex = playlist.length - 1;
            }
            loadSong(currentSongIndex);
            if (isPlaying) playSong();
            animateButton(prevBtn);
        }

        // Play Next
        function playNext() {
            if (isShuffle) {
                let randomIndex;
                do {
                    randomIndex = Math.floor(Math.random() * playlist.length);
                } while (randomIndex === currentSongIndex && playlist.length > 1);
                currentSongIndex = randomIndex;
            } else {
                currentSongIndex++;
                if (currentSongIndex >= playlist.length) {
                    currentSongIndex = 0;
                }
            }
            loadSong(currentSongIndex);
            if (isPlaying) playSong();
            animateButton(nextBtn);
        }

        // Toggle Repeat
        function toggleRepeat() {
            isRepeat = !isRepeat;
            if (isRepeat) {
                repeatBtn.classList.add('active');
                audio.loop = true;
            } else {
                repeatBtn.classList.remove('active');
                audio.loop = false;
            }
            animateButton(repeatBtn);
        }

        // Toggle Shuffle
        function toggleShuffle() {
            isShuffle = !isShuffle;
            if (isShuffle) {
                shuffleBtn.classList.add('active');
            } else {
                shuffleBtn.classList.remove('active');
            }
            animateButton(shuffleBtn);
        }

        // Update Progress (Not used in demo mode)
        function updateProgress() {
            // Demo mode - progress handled by fake animation
        }

        // Update Total Time (Set manually for demo)
        function updateTotalTime() {
            totalTimeEl.textContent = '3:45';
        }

        // Seek
        function seek(e) {
            const width = progressWrapper.clientWidth;
            const clickX = e.offsetX;

            // Calculate new fake progress
            fakeProgress = Math.floor((clickX / width) * fakeDuration);
            const progressPercent = (fakeProgress / fakeDuration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            currentTimeEl.textContent = formatTime(fakeProgress);
        }

        // Handle Song End
        function handleSongEnd() {
            if (!isRepeat) {
                playNext();
            }
        }

        // Format Time
        function formatTime(seconds) {
            if (isNaN(seconds) || seconds === Infinity) return '0:00';

            const minutes = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
        }

        // Animate Button
        function animateButton(button, type = 'scale') {
            if (type === 'rotate') {
                button.style.transform = 'rotate(180deg) scale(0.9)';
                setTimeout(() => {
                    button.style.transform = '';
                }, 300);
            } else {
                button.style.transform = 'scale(0.85)';
                setTimeout(() => {
                    button.style.transform = 'scale(1.1)';
                }, 100);
                setTimeout(() => {
                    button.style.transform = '';
                }, 200);
            }
        }

        // Keyboard Controls
        function handleKeyboard(e) {
            switch (e.code) {
                case 'Space':
                    e.preventDefault();
                    togglePlay();
                    break;
                case 'ArrowLeft':
                    audio.currentTime = Math.max(0, audio.currentTime - 5);
                    break;
                case 'ArrowRight':
                    audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
                    break;
                case 'KeyM':
                    audio.muted = !audio.muted;
                    break;
            }
        }

        // Initialize on load
        window.addEventListener('DOMContentLoaded', init);