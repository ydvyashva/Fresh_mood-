const audio = document.getElementById('audio');
let isPlaying = false;
// Music Player State

const playBtn = document.getElementById('play');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progressSlider = document.getElementById('progress-slider');
const currTime = document.getElementById('currTime');
const durTime = document.getElementById('durTime');
const title = document.getElementById('title');
const cover = document.getElementById('cover');
const volumeSlider = document.getElementById('volume');
const muteIcon = document.getElementById('mute-icon');
const ytBtn = document.getElementById('yt-btn');
const onlineCount = document.getElementById('online-count');
const radioBtn = document.getElementById('radio-btn');
const playlistsBtn = document.getElementById('playlists-btn');
const songsBtn = document.getElementById('songs-btn');
const homeView = document.getElementById('home-view');
const songsView = document.getElementById('songs-view');
const playlistsView = document.getElementById('playlists-view');
const fullSongsList = document.getElementById('full-songs-list');
const totalSongsCount = document.getElementById('total-songs-count');
const playlistsGrid = document.getElementById('playlists-grid');

// ==========================================
// 🎵 ADD YOUR SONGS HERE 🎵
// To add your own songs:
// 1. Create a "songs" folder in this project directory.
// 2. Put your .mp3 files and cover images in that folder.
// 3. Update the list below with your song details.
// ==========================================
const playlists = [
    { id: 'classics', titleHindi: '90s और 20s सांग', titleEng: '90\'S & 20\'S SONG', meta: '65 SONGS • 09:00-18:00 IST', desc: 'The best melodies and timeless hits from the 90s and 20s era.', ytLink: 'https://music.youtube.com/playlist?list=PLTJ1PnzCWyFw' },
    { id: 'bhojpuri', titleHindi: 'भोजपुरिया मूड', titleEng: 'BHOJPURIYA MOOD', meta: '100 SONGS • 18:00-22:00 IST', desc: 'All time hit Bhojpuri songs to fresh up your mood.', ytLink: 'https://music.youtube.com/playlist?list=RDCLAK5uy_nlUHwf0SaQlGN6n_1ZtWhhplysMPwjP2k' },
    { id: 'romantic', titleHindi: 'बॉलीवुड रोमांटिक', titleEng: 'BOLLYWOOD ROMANTIC MOMENTS', meta: '99 SONGS • ALL DAY', desc: 'Beautiful romantic moments from Bollywood to soothe your soul.', ytLink: 'https://music.youtube.com/playlist?list=RDCLAK5uy_miAacfMxVybbt7ketqqnPPbH9LDn1TavU' },
    { id: 'panjabi', titleHindi: 'पंजाबी सांग', titleEng: 'PANJABI SONG', meta: '78 SONGS • ALL DAY', desc: 'The most energetic and trending Punjabi hits for you.', ytLink: 'https://music.youtube.com/playlist?list=RDCLAK5uy_k5OicslPLzEMgpcyeTgam0J1rvvt0h6Ys' },
    { id: 'party', titleHindi: 'पार्टी सांग', titleEng: 'PARTY SONGS', meta: '37 SONGS • ALL DAY', desc: 'Non-stop party hits to keep the energy high. Dance, celebrate and vibe!', ytLink: 'https://music.youtube.com/playlist?list=PLCwHQd7TY_VQ' }
];

const songs = [
    {
        name: 'Tumsa Koi Pyaara | Khuddar | Govinda, Karisma Kapoor | Kumar Sanu, Alka Yagnik |Anu Malik, 90s Hits',
        nameEng: 'Tumsa Koi Pyaara | Khuddar | Govinda, Karisma Kapoor | Kumar Sanu, Alka Yagnik |Anu Malik, 90s Hits',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=3NWMK2MRqIk',
        cover: 'https://i.ytimg.com/vi/3NWMK2MRqIk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBqzcHtUcI2YgnknsdmC6FwPmMwgg'
    },
    {
        name: 'Woh Meri Neend Mera Chain Lyrical - Hum Hain Rahi Pyar Ke | Aamir Khan, Juhi Chawla | Sadhana Sargam',
        nameEng: 'Woh Meri Neend Mera Chain Lyrical - Hum Hain Rahi Pyar Ke | Aamir Khan, Juhi Chawla | Sadhana Sargam',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=bga_0ziOOfQ',
        cover: 'https://i.ytimg.com/vi/bga_0ziOOfQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBqvJMWkp69Qs24ZE35XrF3wOj45g'
    },
    {
        name: 'Saaton Janam Main Tere Full Lyrical |Video Song | Dilwale | Ajay Devgan, Raveena Tandon | Kumar Sanu',
        nameEng: 'Saaton Janam Main Tere Full Lyrical |Video Song | Dilwale | Ajay Devgan, Raveena Tandon | Kumar Sanu',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=oFxbBeYhLqM',
        cover: 'https://i.ytimg.com/vi/oFxbBeYhLqM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAAwWBJRM_HSUc-PzbEwPGjdVMi9g'
    },
    {
        name: 'Oye Raju Pyar Na Kariyo Lyrical Video |Hadh Kar Di Aapne|Anand Bakshi|Anand Raj Anand|Govinda,Rani M',
        nameEng: 'Oye Raju Pyar Na Kariyo Lyrical Video |Hadh Kar Di Aapne|Anand Bakshi|Anand Raj Anand|Govinda,Rani M',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=nNhv8A_rJTg',
        cover: 'https://i.ytimg.com/vi/nNhv8A_rJTg/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLANBtZmIr4nQbbGtwV6_qVtMBsO6g'
    },
    {
        name: 'Bahut Pyar Karte Hain (Male) [Full Song] (HQ) W/ Lyrics + English Translation - Saajan',
        nameEng: 'Bahut Pyar Karte Hain (Male) [Full Song] (HQ) W/ Lyrics + English Translation - Saajan',
        artist: 'thebollysongs8',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=d3lZvNexPL0',
        cover: 'https://i.ytimg.com/vi/d3lZvNexPL0/hqdefault.jpg?sqp=-oaymwE2CNACELwBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgB_gSAAuADigIMCAAQARhyIEwoNDAP&rs=AOn4CLBb12QxpKNThUsNOorelurS5P8d9g'
    },
    {
        name: 'Jeeta Tha Jiske Liye Full Lyrical Video Song | Dilwale | Ajay Devgan, Raveena Tandon |',
        nameEng: 'Jeeta Tha Jiske Liye Full Lyrical Video Song | Dilwale | Ajay Devgan, Raveena Tandon |',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=CTuvMubzXpU',
        cover: 'https://i.ytimg.com/vi/CTuvMubzXpU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD-JOFNAXR6terL4D5ju1XBbJbUrg'
    },
    {
        name: 'Kumar Sanu & Sadhana Sargam Live Sydney - Teri umeed tera intezar - Deewana',
        nameEng: 'Kumar Sanu & Sadhana Sargam Live Sydney - Teri umeed tera intezar - Deewana',
        artist: 'Chintan Ramola',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=i1IsLVz6T9Q',
        cover: 'https://i.ytimg.com/vi/i1IsLVz6T9Q/hqdefault.jpg?sqp=-oaymwE2CNACELwBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhdIBMofzAP&rs=AOn4CLCPEe1TzsSJJBkzR2R2VaWcOcgCPA'
    },
    {
        name: 'Tumse Milne Ko Dil Karta Hai ❤️🎶 | Phool Aur Kaante | Ajay Devgn & Madhoo | Kumar Sanu, Alka Yagnik',
        nameEng: 'Tumse Milne Ko Dil Karta Hai ❤️🎶 | Phool Aur Kaante | Ajay Devgn & Madhoo | Kumar Sanu, Alka Yagnik',
        artist: 'Zee Music Classic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=5y_TCKNzAMI',
        cover: 'https://i.ytimg.com/vi/5y_TCKNzAMI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA-waYz4MduHLqqas2J3hnU4PzaqQ'
    },
    {
        name: '"Bas Ek Sanam Chahiye Aashiqui Ke Liye" Lyrical Video | Aashiqui | Kumar Sanu | Rahul R, Anu Agarwal',
        nameEng: '"Bas Ek Sanam Chahiye Aashiqui Ke Liye" Lyrical Video | Aashiqui | Kumar Sanu | Rahul R, Anu Agarwal',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=fBylcT-TWZw',
        cover: 'https://i.ytimg.com/vi/fBylcT-TWZw/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBzVSm2nDxACx344oIdQ9hlrIrGMA'
    },
    {
        name: 'TU PYAR HAI KISI AUR KA ( Singers, Babla Mehta & Anuradha Paudwal )',
        nameEng: 'TU PYAR HAI KISI AUR KA ( Singers, Babla Mehta & Anuradha Paudwal )',
        artist: 'Swati Channel',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=CTNgz5gb3D8',
        cover: 'https://i.ytimg.com/vi/CTNgz5gb3D8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAdGyfzs9pLo3edoZhCnXPqdIZX2Q'
    },
    {
        name: 'Sochenge Tumhe Pyar- Lyrical | #Deewana | #RishiKapoor, Divya Bharti | 90\'s Best Song',
        nameEng: 'Sochenge Tumhe Pyar- Lyrical | #Deewana | #RishiKapoor, Divya Bharti | 90\'s Best Song',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=lFdSi01tpYM',
        cover: 'https://i.ytimg.com/vi/lFdSi01tpYM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAXkGIFCQ96_y7VP5dltx-T3WjfjQ'
    },
    {
        name: 'Raah Mein Unse Mulaqat - Lyrical | Ajay Devgn, Tabu | Kumar Sanu, Alka Yagnik |Vijaypath | Anu Malik',
        nameEng: 'Raah Mein Unse Mulaqat - Lyrical | Ajay Devgn, Tabu | Kumar Sanu, Alka Yagnik |Vijaypath | Anu Malik',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=dDR4oiyjUBA',
        cover: 'https://i.ytimg.com/vi/dDR4oiyjUBA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCxhh9bOMSGCezO0nhPmENsvQ5tTA'
    },
    {
        name: 'Main Duniya Bhula Doonga - Lyrical Video Song || Aashiqui | Kumar Sanu | Rahul Roy, Anu Agarwal',
        nameEng: 'Main Duniya Bhula Doonga - Lyrical Video Song || Aashiqui | Kumar Sanu | Rahul Roy, Anu Agarwal',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=otQmzlm-s7Q',
        cover: 'https://i.ytimg.com/vi/otQmzlm-s7Q/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCcCii01uQgrLjabNscz5FXYUmn3Q'
    },
    {
        name: 'Lyrical: Tumhein Apna Banane Ki Kasam | Sadak | Kumar Sanu,Anuradha Paudwal |Sanjay Dutt,Pooja Bhatt',
        nameEng: 'Lyrical: Tumhein Apna Banane Ki Kasam | Sadak | Kumar Sanu,Anuradha Paudwal |Sanjay Dutt,Pooja Bhatt',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=tPNwGuu_rQ4',
        cover: 'https://i.ytimg.com/vi/tPNwGuu_rQ4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAzuT2KqLT6BQI7sr00CgjqTzGp0A'
    },
    {
        name: 'Tum dil ki dhakdan mein rehete ho - abhijeet bhattacharya | unplugged | 90+ million',
        nameEng: 'Tum dil ki dhakdan mein rehete ho - abhijeet bhattacharya | unplugged | 90+ million',
        artist: '90+ million',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=p1jhKCIoVjI',
        cover: 'https://i.ytimg.com/vi/p1jhKCIoVjI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDTfoXJnEmGPqfGy9naO8xZb02kwg'
    },
    {
        name: 'Ustad Nusrat Fateh Ali Khan - Dulhe Ka Sehra Suhana in HD',
        nameEng: 'Ustad Nusrat Fateh Ali Khan - Dulhe Ka Sehra Suhana in HD',
        artist: 'tgdproduction10',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=2OsyNo53MzU',
        cover: 'https://i.ytimg.com/vi/2OsyNo53MzU/hqdefault.jpg?sqp=-oaymwE2CNACELwBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhlIE0oSzAP&rs=AOn4CLAASvp7hHB9x25mVkrlbvb7znYY_w'
    },
    {
        name: 'Maine Pyaar Tumhi Se Kiya Hai Lyrical- Phool Aur Kaante | Ajay Devgn & Madhoo | Anuradha & Kumar',
        nameEng: 'Maine Pyaar Tumhi Se Kiya Hai Lyrical- Phool Aur Kaante | Ajay Devgn & Madhoo | Anuradha & Kumar',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=-N-k56i7M2k',
        cover: 'https://i.ytimg.com/vi/-N-k56i7M2k/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBMR5Fb2WgdDMb6Kmsyq5vOcTcT5Q'
    },
    {
        name: 'Ab Tere Bin Jee Lenge Hum Lyrical Video | Aashiqui | Kumar Sanu | Sameer | Anu Agarwal, Rahul Roy',
        nameEng: 'Ab Tere Bin Jee Lenge Hum Lyrical Video | Aashiqui | Kumar Sanu | Sameer | Anu Agarwal, Rahul Roy',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=rXHY4Cv9cA8',
        cover: 'https://i.ytimg.com/vi/rXHY4Cv9cA8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDsx3-8brvKfpY5RAvJ6HEwBlbNsQ'
    },
    {
        name: 'Kitna Haseen Chehra Full Lyrical Video Song | Dilwale | Ajay Devgan, Raveena Tandon | Kumar Sanu',
        nameEng: 'Kitna Haseen Chehra Full Lyrical Video Song | Dilwale | Ajay Devgan, Raveena Tandon | Kumar Sanu',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=qGOTe3KmCdY',
        cover: 'https://i.ytimg.com/vi/qGOTe3KmCdY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCDBbVtD78Et9mb3dBfSME6DNRGoQ'
    },
    {
        name: 'Tujhko Na Dekhu Toh (Jaanwar) Sunidhi Chauhan, Udit Narayan',
        nameEng: 'Tujhko Na Dekhu Toh (Jaanwar) Sunidhi Chauhan, Udit Narayan',
        artist: 'Sunidhi Songs',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=cGKBs7rokos',
        cover: 'https://i.ytimg.com/vi/cGKBs7rokos/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAXvK7VuiNaKisIbdT8-bSKi6BEFQ'
    },
    {
        name: 'Chand Tare Phool - 4K Video | Tum Se Achcha Kaun Hai | Nakul Kapoor | 90\'s Best Romantic Songs',
        nameEng: 'Chand Tare Phool - 4K Video | Tum Se Achcha Kaun Hai | Nakul Kapoor | 90\'s Best Romantic Songs',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=BtdiNnrftYM',
        cover: 'https://i.ytimg.com/vi/BtdiNnrftYM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB538vXlVemmTeunw8Puhx1Ww6nqA'
    },
    {
        name: 'Tum Dil Ki Dhadkan Mein - VIDEO | Suniel Shetty | Dhadkan | Singer : Kumar Sanu | Romantic Song',
        nameEng: 'Tum Dil Ki Dhadkan Mein - VIDEO | Suniel Shetty | Dhadkan | Singer : Kumar Sanu | Romantic Song',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=nRJ8vHpi6_g',
        cover: 'https://i.ytimg.com/vi/nRJ8vHpi6_g/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLARoplD9UzSllw_C3ZJopIiF8t4Zw'
    },
    {
        name: 'Sab Kuchh Bhula Diya Lyrical Video | Hum Tumhare Hain Sanam | Sonu N,Sapna A|Shahrukh Khan,Madhuri D',
        nameEng: 'Sab Kuchh Bhula Diya Lyrical Video | Hum Tumhare Hain Sanam | Sonu N,Sapna A|Shahrukh Khan,Madhuri D',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=xKx_80QM2LU',
        cover: 'https://i.ytimg.com/vi/xKx_80QM2LU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB3t2HRpIZei-UnValLylHtV8wBFg'
    },
    {
        name: 'Dheere Dheere Pyar Ko Badhana Hai | Phool Aur Kaante | Kumar Sanu, Alka Yagnik | Ajay Devgn & Madhoo',
        nameEng: 'Dheere Dheere Pyar Ko Badhana Hai | Phool Aur Kaante | Kumar Sanu, Alka Yagnik | Ajay Devgn & Madhoo',
        artist: 'Zee Music Classic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=zuPoUsdXrqM',
        cover: 'https://i.ytimg.com/vi/zuPoUsdXrqM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDhDQuZLrM0HroGGX5d26WYKktyNA'
    },
    {
        name: 'Jeeye To Jeeye Kaise -Lyrical | Saajan | Pankaj Udhas | Salman Khan & Madhuri | 90\'s Hindi Sad Songs',
        nameEng: 'Jeeye To Jeeye Kaise -Lyrical | Saajan | Pankaj Udhas | Salman Khan & Madhuri | 90\'s Hindi Sad Songs',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=wYdXuNtJkPk',
        cover: 'https://i.ytimg.com/vi/wYdXuNtJkPk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC8KfoKXkDOoGqRWGcy3CdKGreZwQ'
    },
    {
        name: 'Hum Lakh Chupaye Pyar Magar | 4K Video Song | Jaan Tere Naam - Kumar Sanu, Asha Bhosle',
        nameEng: 'Hum Lakh Chupaye Pyar Magar | 4K Video Song | Jaan Tere Naam - Kumar Sanu, Asha Bhosle',
        artist: 'Ultra Bollywood',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=wuLJtA0uJro',
        cover: 'https://i.ytimg.com/vi/wuLJtA0uJro/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDqeSzRL-ISwXXHVprXZgnDL5IPUQ'
    },
    {
        name: 'Nahin Yeh Ho Nahin Sakta -Lyrical | Bobby Deol, Twinkle Khanna | Kumar Sanu, Sadhana Sargam| Barsaat',
        nameEng: 'Nahin Yeh Ho Nahin Sakta -Lyrical | Bobby Deol, Twinkle Khanna | Kumar Sanu, Sadhana Sargam| Barsaat',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=RjJxWRFfG3s',
        cover: 'https://i.ytimg.com/vi/RjJxWRFfG3s/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC1U0XObYFz_LEyS8t__OD58YNkQw'
    },
    {
        name: 'Kahin mujhe pyar hua to nahin hai | HD(1993) Kumar Sanu, Alka Yagnik',
        nameEng: 'Kahin mujhe pyar hua to nahin hai | HD(1993) Kumar Sanu, Alka Yagnik',
        artist: 'SADABAHAR HITS',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=2nypvYilIkA',
        cover: 'https://i.ytimg.com/vi/2nypvYilIkA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA0axlliodB1rwAhjyk80Rv52gsvA'
    },
    {
        name: 'Tera Naam Liya Tujhe Yaad Kiya | Ram Lakhan | Manhar Udhas | Anuradha Paudwal | 90s Hits Songs',
        nameEng: 'Tera Naam Liya Tujhe Yaad Kiya | Ram Lakhan | Manhar Udhas | Anuradha Paudwal | 90s Hits Songs',
        artist: 'media',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=_p0QrO4Mq9Q',
        cover: 'https://i.ytimg.com/vi/_p0QrO4Mq9Q/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCURyxduH53mCHQHVnz0_K3v3ivWQ'
    },
    {
        name: 'Kitna Pyaara Tujhe Rabne Banaya | Raja Hindustani | Alka Yagnik, Udit Narayan | 90\'s Hits',
        nameEng: 'Kitna Pyaara Tujhe Rabne Banaya | Raja Hindustani | Alka Yagnik, Udit Narayan | 90\'s Hits',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=wV8njoRVefQ',
        cover: 'https://i.ytimg.com/vi/wV8njoRVefQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBjYIHSog8zuaZNRmhNAWIW2tSgXw'
    },
    {
        name: 'Hum Pyaar Hai Tumhare',
        nameEng: 'Hum Pyaar Hai Tumhare',
        artist: 'The Kumar Sanu Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=4ImdbyqnH8w',
        cover: 'https://i.ytimg.com/vi/4ImdbyqnH8w/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC8hfE_8ZDvY1aV2oXpywMPgRmk7A'
    },
    {
        name: 'Ek Ladki Ko Dekha | एक लडकी को देखा | 1942 A love story | Kumar Sanu | Anil Kapoor | Manisha Koirala',
        nameEng: 'Ek Ladki Ko Dekha | एक लडकी को देखा | 1942 A love story | Kumar Sanu | Anil Kapoor | Manisha Koirala',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=htMvfOfixuM',
        cover: 'https://i.ytimg.com/vi/htMvfOfixuM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBUjgcbVBsDmXLkVeYo6jGKe9mzKg'
    },
    {
        name: 'Tere Dar Par Sanam - Male Version - Phir Teri Kahani Yaad Aayee | Kumar Sanu | Rahul Roy',
        nameEng: 'Tere Dar Par Sanam - Male Version - Phir Teri Kahani Yaad Aayee | Kumar Sanu | Rahul Roy',
        artist: 'Zee Music Classic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=5dWbn_qER3s',
        cover: 'https://i.ytimg.com/vi/5dWbn_qER3s/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA8teip9n0MqCLF-Og2BYQJ2C6cCA'
    },
    {
        name: 'Chura Ke Dil Mera - JHANKAR BEATS | | Akshay & Shilpa',
        nameEng: 'Chura Ke Dil Mera - JHANKAR BEATS | | Akshay & Shilpa',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=6Na7GSV9bVY',
        cover: 'https://i.ytimg.com/vi/6Na7GSV9bVY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA24wK497VQaJSeLzyaVCnDvCUVqg'
    },
    {
        name: 'Lyrical : Tu Meri Zindagi Hai | Aashiqui | Anuradha Paudwal, Kumar Sanu |Rahul Roy, Anu Agarwal',
        nameEng: 'Lyrical : Tu Meri Zindagi Hai | Aashiqui | Anuradha Paudwal, Kumar Sanu |Rahul Roy, Anu Agarwal',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=oEg_iXEWlt4',
        cover: 'https://i.ytimg.com/vi/oEg_iXEWlt4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB0pGv24J6nSaQ4bv_Ji2hpGGVtAQ'
    },
    {
        name: 'Chori Chori Dil Tera (HD) - Kumar Sanu Songs - Romantic Songs - 90\'s Love Song',
        nameEng: 'Chori Chori Dil Tera (HD) - Kumar Sanu Songs - Romantic Songs - 90\'s Love Song',
        artist: 'Shemaroo Filmi Gaane',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=QjqKXFGM3eI',
        cover: 'https://i.ytimg.com/vi/QjqKXFGM3eI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBToDMLBrdswvaJxbeXUAwVCCll6w'
    },
    {
        name: 'Ek Aisi Ladki Thi Jise Mai Pyar Karta Tha...      Kumar Sanu and Alka Yagnik ...  Nadeem Shravan.flv',
        nameEng: 'Ek Aisi Ladki Thi Jise Mai Pyar Karta Tha...      Kumar Sanu and Alka Yagnik ...  Nadeem Shravan.flv',
        artist: 'Asim Ghulam',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=Dz1Ad3cdtQA',
        cover: 'https://i.ytimg.com/vi/Dz1Ad3cdtQA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAD8BUo2vA0Kdrnw4J34XEAHxmkig'
    },
    {
        name: 'Achha Sila Diya Toone Mere Pyar Ka Full Video | Bewafa Sanam | Krishan Kumar, Shilpa S | Sonu Nigam',
        nameEng: 'Achha Sila Diya Toone Mere Pyar Ka Full Video | Bewafa Sanam | Krishan Kumar, Shilpa S | Sonu Nigam',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=G7AdjVDBLO8',
        cover: 'https://i.ytimg.com/vi/G7AdjVDBLO8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDRVBHzo74kefwTq8bmFDK8XLCw8g'
    },
    {
        name: 'Tere Dard Se Dil (Jhankar Beats)',
        nameEng: 'Tere Dard Se Dil (Jhankar Beats)',
        artist: 'The Kumar Sanu Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=TgHYW8ubFko',
        cover: 'https://i.ytimg.com/vi/TgHYW8ubFko/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAo-sl5cYv7zV7QrR_vUBVzT7zCSw'
    },
    {
        name: 'Na Kajare Ki Dhar mohra Full Hd Video Song 1080p bollyhd nettube myodi',
        nameEng: 'Na Kajare Ki Dhar mohra Full Hd Video Song 1080p bollyhd nettube myodi',
        artist: 'Ashok Nishad',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=yWAWNe74vgM',
        cover: 'https://i.ytimg.com/vi/yWAWNe74vgM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAMnqGZND2PBMFN1snPCQBW2pAVnw'
    },
    {
        name: 'Hum Yaar Hai Tumhare | Alka Yagnik | Udit Narayan | Haan Maine Bhi Pyaar Kiya (2002)',
        nameEng: 'Hum Yaar Hai Tumhare | Alka Yagnik | Udit Narayan | Haan Maine Bhi Pyaar Kiya (2002)',
        artist: 'Bollywood Sadabahar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=uIOrAkrjwp4',
        cover: 'https://i.ytimg.com/vi/uIOrAkrjwp4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLArhv6xAAAJOAxrA5uH_U8mYd-OCw'
    },
    {
        name: 'Aitbaar Nahi Karna - Abhijeet Bhattacharya | Qayamat | Best Hindi Song',
        nameEng: 'Aitbaar Nahi Karna - Abhijeet Bhattacharya | Qayamat | Best Hindi Song',
        artist: 'Madhur Sangeet',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=HoMSu1iw0Zw',
        cover: 'https://i.ytimg.com/vi/HoMSu1iw0Zw/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLASYN9dQYdj4nuvF_5jziyKc-xu_Q'
    },
    {
        name: 'Dekha Hai Pehli Baar -| Saajan | Alka Yagnik Live Performance',
        nameEng: 'Dekha Hai Pehli Baar -| Saajan | Alka Yagnik Live Performance',
        artist: 'Ashirbad Studio Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=WAgJ8KM5AVQ',
        cover: 'https://i.ytimg.com/vi/WAgJ8KM5AVQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBf3NpGXpaIvdw14q2R4liUKV7xqA'
    },
    {
        name: 'Aankh Hai Bhari Bhari (Male)  | Tum Se Achcha Kaun Hai | Ishtar Music #bollywood',
        nameEng: 'Aankh Hai Bhari Bhari (Male)  | Tum Se Achcha Kaun Hai | Ishtar Music #bollywood',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=OgocnLh9P1M',
        cover: 'https://i.ytimg.com/vi/OgocnLh9P1M/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAheaushkJCqgCXDvW1jUfVo2z9tw'
    },
    {
        name: 'Kya Karte They Sajna [Full Song] Phir Lehraya Lal Dupatta',
        nameEng: 'Kya Karte They Sajna [Full Song] Phir Lehraya Lal Dupatta',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=Zi9UBJQMz3I',
        cover: 'https://i.ytimg.com/vi/Zi9UBJQMz3I/hqdefault.jpg?sqp=-oaymwE2CNACELwBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgB_gSAAuADigIMCAAQARg7IGIocjAP&rs=AOn4CLD66jcuumqeu2J5_9ES6yZPw8GtGQ'
    },
    {
        name: 'देखने वालों ने क्या-क्या | Dekhne Waalon Ne | Chori Chori Chupke Chupke | Udit Narayan | Alka Yagnik',
        nameEng: 'देखने वालों ने क्या-क्या | Dekhne Waalon Ne | Chori Chori Chupke Chupke | Udit Narayan | Alka Yagnik',
        artist: 'Shemaroo Filmi Gaane',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=_dUAVM5ERXA',
        cover: 'https://i.ytimg.com/vi/_dUAVM5ERXA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDgH_y6CdeuBFsfDywFkm4U5VmNEg'
    },
    {
        name: 'Tum To Thehre Pardesi | Altaf Raja | Hindi Album Songs | Video Jukebox - #RomanticSong',
        nameEng: 'Tum To Thehre Pardesi | Altaf Raja | Hindi Album Songs | Video Jukebox - #RomanticSong',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=lRBIcaSV-Ns',
        cover: 'https://i.ytimg.com/vi/lRBIcaSV-Ns/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBA37UDZX2WDl1LRPBcD40aWxsthw'
    },
    {
        name: 'Chehra Kya Dekhte Ho - Kumar Sanu | Asha Bhosle | Romantic Song| Kumar Sanu Hits Songs',
        nameEng: 'Chehra Kya Dekhte Ho - Kumar Sanu | Asha Bhosle | Romantic Song| Kumar Sanu Hits Songs',
        artist: 'Madhur Sangeet',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=9v2bq2JHt4I',
        cover: 'https://i.ytimg.com/vi/9v2bq2JHt4I/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCmI29Mz0aM5cESW-uWxDIUqbg_4w'
    },
    {
        name: 'Na Kajare Ki Dhar mohra Full Hd Video Song 1080p bollyhd nettube myodi',
        nameEng: 'Na Kajare Ki Dhar mohra Full Hd Video Song 1080p bollyhd nettube myodi',
        artist: 'Ashok Nishad',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=yWAWNe74vgM',
        cover: 'https://i.ytimg.com/vi/yWAWNe74vgM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAMnqGZND2PBMFN1snPCQBW2pAVnw'
    },
    {
        name: 'Too Shayar Hai Main Teri Shayari - Saajan Alka Yagnik.',
        nameEng: 'Too Shayar Hai Main Teri Shayari - Saajan Alka Yagnik.',
        artist: 'IDeal Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=Gg9ZUppafLo',
        cover: 'https://i.ytimg.com/vi/Gg9ZUppafLo/hqdefault.jpg?sqp=-oaymwE2CNACELwBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgBgAWAAuADigIMCAAQARh_IEcoKjAP&rs=AOn4CLDitPoVPULPHkdLUnDzEDc9Py18ig'
    },
    {
        name: 'Paas Woh Aane Lage | Main Khiladi Tu Anari | Kumar Sanu & Alka Yagnik | 90\'s Hindi Songs',
        nameEng: 'Paas Woh Aane Lage | Main Khiladi Tu Anari | Kumar Sanu & Alka Yagnik | 90\'s Hindi Songs',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=w89fWEelFns',
        cover: 'https://i.ytimg.com/vi/w89fWEelFns/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB1Y2iPLEt--WT4s8ICKZJkEMNG8A'
    },
    {
        name: 'Chhupana Bhi Nahin Aata Full Video Song | Baazigar | Shahrukh Khan, Kajol | Vinod Rathod',
        nameEng: 'Chhupana Bhi Nahin Aata Full Video Song | Baazigar | Shahrukh Khan, Kajol | Vinod Rathod',
        artist: 'Venus Movies',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=fg9G1dacXjk',
        cover: 'https://i.ytimg.com/vi/fg9G1dacXjk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDeldJtIcCQszksaxFAwk5YOv0i-Q'
    },
    {
        name: 'Is Tarah Aashiqui Ka Lyrical | Imtihan | Kumar Sanu | Saif Ali Khan, Raveena Tandon | Anu Malik',
        nameEng: 'Is Tarah Aashiqui Ka Lyrical | Imtihan | Kumar Sanu | Saif Ali Khan, Raveena Tandon | Anu Malik',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=Y-o8NQ8Y36A',
        cover: 'https://i.ytimg.com/vi/Y-o8NQ8Y36A/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAvkGD_LZikp61kvma0lAt6kr-Ryw'
    },
    {
        name: 'Tumse Milna Lyrical Video | Tere Naam | Himesh Reshammiya | Salman Khan, Bhoomika Chawla',
        nameEng: 'Tumse Milna Lyrical Video | Tere Naam | Himesh Reshammiya | Salman Khan, Bhoomika Chawla',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=526hvVlBP1U',
        cover: 'https://i.ytimg.com/vi/526hvVlBP1U/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAVa9TFx6BHOvm8-9AhdeW3LUbldA'
    },
    {
        name: 'Kyo Kisi Ko (Video Song)| Tere Naam | Salman Khan, Bhumika Chawla  |Udit Narayan, Himesh Reshammiya',
        nameEng: 'Kyo Kisi Ko (Video Song)| Tere Naam | Salman Khan, Bhumika Chawla  |Udit Narayan, Himesh Reshammiya',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=iCZfjggJg3M',
        cover: 'https://i.ytimg.com/vi/iCZfjggJg3M/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLATFyYotnWlVKjxgAQFUH8sH4mWgw'
    },
    {
        name: 'Dil Ka Aalam (Full Song) | Aashiqui | Kumar Sanu | T-Series',
        nameEng: 'Dil Ka Aalam (Full Song) | Aashiqui | Kumar Sanu | T-Series',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=BaAoZA0fup0',
        cover: 'https://i.ytimg.com/vi/BaAoZA0fup0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCL9-VB5OuRZRahL7WEUBPAEJAWgQ'
    },
    {
        name: 'Pehli Pehli Baar Mohabbat Ki Hai Full Video Song | Sirf Tum|Kumar Sanu,Alka Yagnik|Sanjay K, Priya G',
        nameEng: 'Pehli Pehli Baar Mohabbat Ki Hai Full Video Song | Sirf Tum|Kumar Sanu,Alka Yagnik|Sanjay K, Priya G',
        artist: 'T-Series Bollywood Classics',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=cBGDDBHN22U',
        cover: 'https://i.ytimg.com/vi/cBGDDBHN22U/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDJmjJLls6gdNFsrwctA_x0lzRa0w'
    },
    {
        name: 'तूने दिल मेरा तोड़ा | Tune Dil Mera Toda Kahi | Sanam Bewafa (1990) | Lata Mangeshkar | 90s Sad Song',
        nameEng: 'तूने दिल मेरा तोड़ा | Tune Dil Mera Toda Kahi | Sanam Bewafa (1990) | Lata Mangeshkar | 90s Sad Song',
        artist: 'Shemaroo Filmi Gaane',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=nG85YFR3o6U',
        cover: 'https://i.ytimg.com/vi/nG85YFR3o6U/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD0FVeL7j1UbeOeVgNbZGYGPHp86Q'
    },
    {
        name: 'Kaash Kahin Aisa Hota - LYRICAL | Akshay Kumar & Raveena Tandon | Mohra | 90s Best Romantic Sad Song',
        nameEng: 'Kaash Kahin Aisa Hota - LYRICAL | Akshay Kumar & Raveena Tandon | Mohra | 90s Best Romantic Sad Song',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=TRUuSFW80Rk',
        cover: 'https://i.ytimg.com/vi/TRUuSFW80Rk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBc_KJAZ2yMVt9DGzvGkzRm8ZZovQ'
    },
    {
        name: 'Aawara Hawa Ka Jhonka Hoon  Song - Altaf Raja',
        nameEng: 'Aawara Hawa Ka Jhonka Hoon  Song - Altaf Raja',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=-pIMyf5dOnA',
        cover: 'https://i.ytimg.com/vi/-pIMyf5dOnA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDdVf2apgqrHa_Wf4swVIyeW87r_Q'
    },
    {
        name: 'Love Tujhe Love Main Karta Hoon | Teri Adaaon Pe Marta Hoon ❤️| Kumar Sanu | Alka Y | Barsaat | 1995',
        nameEng: 'Love Tujhe Love Main Karta Hoon | Teri Adaaon Pe Marta Hoon ❤️| Kumar Sanu | Alka Y | Barsaat | 1995',
        artist: 'Bollywood Dhamaka',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=GxaTSDnI71w',
        cover: 'https://i.ytimg.com/vi/GxaTSDnI71w/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBCk9FQ-Yugtaale4YUIDmMGFBUKA'
    },
    {
        name: 'Tere Dard Se Dil Aabad Raha  | Deewana Movie | Shahrukh Khan | Rishi Kapoor | Divya Bharti',
        nameEng: 'Tere Dard Se Dil Aabad Raha  | Deewana Movie | Shahrukh Khan | Rishi Kapoor | Divya Bharti',
        artist: 'Shemaroo Musical Maestros',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=XWKazQwFFdY',
        cover: 'https://i.ytimg.com/vi/XWKazQwFFdY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAIFE5o8rpoDDBRIxKdpYGMGb09Yg'
    },
    {
        name: 'Dil Cheer Ke Dekh | Divya Bharti | Kamal Sadanah | Kumar Sanu | Rang Movie | 90\'s Romantic Song',
        nameEng: 'Dil Cheer Ke Dekh | Divya Bharti | Kamal Sadanah | Kumar Sanu | Rang Movie | 90\'s Romantic Song',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=9f6GhUb-WdM',
        cover: 'https://i.ytimg.com/vi/9f6GhUb-WdM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAIlYVbfCs4NclC5Tk6zHUiA3Dz1Q'
    },
    {
        name: 'Premi Aashiq Aawaara - Phool Aur Kaante | Kumar Sanu | Ajay Devgn & Madhoo',
        nameEng: 'Premi Aashiq Aawaara - Phool Aur Kaante | Kumar Sanu | Ajay Devgn & Madhoo',
        artist: 'Zee Music Classic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=rMbQufI9xQw',
        cover: 'https://i.ytimg.com/vi/rMbQufI9xQw/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDX0CAyjX9nSKek-VzyU2qcGYme8w'
    },
    {
        name: 'Dil Diwana (Duet)',
        nameEng: 'Dil Diwana (Duet)',
        artist: 'Anuradha Paudwal Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'classics',
        src: 'https://music.youtube.com/watch?v=Mfeg92XPXik',
        cover: 'https://i.ytimg.com/vi/Mfeg92XPXik/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC2o-tgpavu5epM7wK4pwwczafU0w'
    },
    {
        name: 'PAGLE BANA DELU (Song) | Pramod Premi | Vicky Vox | Priya Raghuvanshi | Bhojpuri Romantic Song 2026',
        nameEng: 'PAGLE BANA DELU (Song) | Pramod Premi | Vicky Vox | Priya Raghuvanshi | Bhojpuri Romantic Song 2026',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=9hYyZu2KcxQ',
        cover: 'https://i.ytimg.com/vi/9hYyZu2KcxQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDqfS5dpRjIzmArWbKLEcBQ0pOBJw'
    },
    {
        name: '#Video | Lahanga Se Mahanga | Pawan Singh, Shivani Singh | Ft Niharica Raizada | Bhojpuri Song 2026',
        nameEng: '#Video | Lahanga Se Mahanga | Pawan Singh, Shivani Singh | Ft Niharica Raizada | Bhojpuri Song 2026',
        artist: 'IVY Bhojpuri Dhamaka',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=ahc8zhtzQSk',
        cover: 'https://i.ytimg.com/vi/ahc8zhtzQSk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBpDkFAFYGH9oU52pJ8kSTJyDpRug'
    },
    {
        name: 'Kamar Me Dagi',
        nameEng: 'Kamar Me Dagi',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=EtynM6-FoNw',
        cover: 'https://i.ytimg.com/vi/EtynM6-FoNw/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDBO97Togubvl-pu0qRCjjbV29zUA'
    },
    {
        name: 'Pistaul',
        nameEng: 'Pistaul',
        artist: 'Ritik Singh Entertainment',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=cHxOhULg3h0',
        cover: 'https://i.ytimg.com/vi/cHxOhULg3h0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDLhj5zF4kvBvmgiGGqfaMnBdsxVQ'
    },
    {
        name: 'Sadiya Sarkawa Raja Ji',
        nameEng: 'Sadiya Sarkawa Raja Ji',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=iZd0bPm7q28',
        cover: 'https://i.ytimg.com/vi/iZd0bPm7q28/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDq5l6wUjpPkdRCkrJFUZonSmxi5A'
    },
    {
        name: 'Case Teri Rani Ladegi',
        nameEng: 'Case Teri Rani Ladegi',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=1E-y6mZUrjo',
        cover: 'https://i.ytimg.com/vi/1E-y6mZUrjo/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB_fZcg5npUD57KywvApZTiXKOTRQ'
    },
    {
        name: '#Video | सड़िया करिया | #Ankush Raja | Sadiya Kariyai Ke Lai | #Karishma Kakkar | Viral Bhojpuri Song',
        nameEng: '#Video | सड़िया करिया | #Ankush Raja | Sadiya Kariyai Ke Lai | #Karishma Kakkar | Viral Bhojpuri Song',
        artist: 'Aadishakti Films',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=fgLhVyrg5d8',
        cover: 'https://i.ytimg.com/vi/fgLhVyrg5d8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAQpc-WQ5Ko8gQ4dHy3BUWqrzEdiw'
    },
    {
        name: '#Video | #नीलकमल सिंह | धरS कमर राजा जी | #Neelkamal Singh | Shrishti Uttrakhandi | Bhojpuri Song',
        nameEng: '#Video | #नीलकमल सिंह | धरS कमर राजा जी | #Neelkamal Singh | Shrishti Uttrakhandi | Bhojpuri Song',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=sAloiE9-OIA',
        cover: 'https://i.ytimg.com/vi/sAloiE9-OIA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAI4b7cnq7Hq85GWcOgzHl07tE9hA'
    },
    {
        name: 'आहो राजा | #Pawan Singh (4K Video) Featuring : Darshana Banik | Aaho Raja | New Bhojpuri Song 2026',
        nameEng: 'आहो राजा | #Pawan Singh (4K Video) Featuring : Darshana Banik | Aaho Raja | New Bhojpuri Song 2026',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Kx4c66-GjgE',
        cover: 'https://i.ytimg.com/vi/Kx4c66-GjgE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBW9nBUI-ep45Wd1hEf2QPKRndPhw'
    },
    {
        name: 'Maroon Color Sadiya #dineshlalyadav #Aamrapali Dubey #Kalpana #Neelkamal Singh | FASAL | Movie Song',
        nameEng: 'Maroon Color Sadiya #dineshlalyadav #Aamrapali Dubey #Kalpana #Neelkamal Singh | FASAL | Movie Song',
        artist: 'Worldwide Records Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=zmwfd8x0DrM',
        cover: 'https://i.ytimg.com/vi/zmwfd8x0DrM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLABCZFxk_eLfxIoa801rjB7Ik1xqw'
    },
    {
        name: '#Video | #Neelkamal Singh | Photo Zoom Zoom  | फोटो जूम जूम | #नीलकमल सिंह | #Shweta M | Hit Song',
        nameEng: '#Video | #Neelkamal Singh | Photo Zoom Zoom  | फोटो जूम जूम | #नीलकमल सिंह | #Shweta M | Hit Song',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=__ysgcs3-cQ',
        cover: 'https://i.ytimg.com/vi/__ysgcs3-cQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDUfpdvtnyFaXj_3ozLN8oWVTXdeA'
    },
    {
        name: 'Khesari Lal New Song | Kamariya Mein Peer | भोजपुरी गाना | New Bhojpuri Song | Bhojpuri Gana',
        nameEng: 'Khesari Lal New Song | Kamariya Mein Peer | भोजपुरी गाना | New Bhojpuri Song | Bhojpuri Gana',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=dDctHCUp1T4',
        cover: 'https://i.ytimg.com/vi/dDctHCUp1T4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBnR8lev13I2PaCU--dzcNN-gMiZA'
    },
    {
        name: '#Video | It’s Sizzling Hot | #Khesari Lal Yadav, Shilpi Raj | Bhojpuri New Song 2026',
        nameEng: '#Video | It’s Sizzling Hot | #Khesari Lal Yadav, Shilpi Raj | Bhojpuri New Song 2026',
        artist: 'IVY Bhojpuri Dhamaka',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=8m4qAKkl-Vs',
        cover: 'https://i.ytimg.com/vi/8m4qAKkl-Vs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAU4z_0T4hADYze40hsTLRTImgpQw'
    },
    {
        name: '#Video #Shilpi Raj | अपने लभर को धोखा दो | Ft- #Mani Meraj | #Chand Jee | Apne Labhar Ko Dhokha Do',
        nameEng: '#Video #Shilpi Raj | अपने लभर को धोखा दो | Ft- #Mani Meraj | #Chand Jee | Apne Labhar Ko Dhokha Do',
        artist: 'Trimurti Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=PpZAQEX8E5k',
        cover: 'https://i.ytimg.com/vi/PpZAQEX8E5k/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBIfy_oytkeD8baaUY5Nob8DcGPvA'
    },
    {
        name: 'Dhamaal 4: CHATNI (Song) | Ajay Devgn, Arshad,Ritiesh, Jaaved, Ravi Kishan | Neelkamal, Aditya,Mamta',
        nameEng: 'Dhamaal 4: CHATNI (Song) | Ajay Devgn, Arshad,Ritiesh, Jaaved, Ravi Kishan | Neelkamal, Aditya,Mamta',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=gZWLEm4JLQk',
        cover: 'https://i.ytimg.com/vi/gZWLEm4JLQk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCievgs4kkPpF1igTu0cXIULGQWkA'
    },
    {
        name: '#video | साउंड पर सुताके चार राउंड मारले | #अवधेश प्रेमी यादव का हिट आर्केस्ट्रा गाना | #Bhojpuri |',
        nameEng: '#video | साउंड पर सुताके चार राउंड मारले | #अवधेश प्रेमी यादव का हिट आर्केस्ट्रा गाना | #Bhojpuri |',
        artist: 'Awadhesh Premi Entertainment',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=mg2qmvQBwGA',
        cover: 'https://i.ytimg.com/vi/mg2qmvQBwGA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBgY9wqv_XtIBDKmdE4FkQetKGpCA'
    },
    {
        name: 'Power Star Pawan Singh: Devra Nihare (Song) | Neelam Giri | Superhit Bhojpuri Song 2026',
        nameEng: 'Power Star Pawan Singh: Devra Nihare (Song) | Neelam Giri | Superhit Bhojpuri Song 2026',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=4EL-SO5S2TY',
        cover: 'https://i.ytimg.com/vi/4EL-SO5S2TY/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB1amoyrrma_u48vqA8-2380dvTIQ'
    },
    {
        name: '#video - Tohar Kamar Ha Ki Matka | Ft. #Ankit Jack | Shilpi Raj | तोहार कमर ह की मटका |Bhojpuri Song',
        nameEng: '#video - Tohar Kamar Ha Ki Matka | Ft. #Ankit Jack | Shilpi Raj | तोहार कमर ह की मटका |Bhojpuri Song',
        artist: 'Jack Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=j5WMXBM9PZI',
        cover: 'https://i.ytimg.com/vi/j5WMXBM9PZI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLC9LhSlk28CZovwzMqL4qotYxkoQA'
    },
    {
        name: 'Bhugol Devra | Pramod Premi New Song ft. Priya Raghuvanshi | New Bhojpuri Song | Bhojpuri Gana',
        nameEng: 'Bhugol Devra | Pramod Premi New Song ft. Priya Raghuvanshi | New Bhojpuri Song | Bhojpuri Gana',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=hTBNn3evx0M',
        cover: 'https://i.ytimg.com/vi/hTBNn3evx0M/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLA5ynxNyH5e2Oq9QDm5QmZ2ZQ0-Sw'
    },
    {
        name: 'Awadhesh Premi New Song 2025 | Aankh Ke Kajarwa | Shilpi Raj | New Bhojpuri Song | Bhojpuri Gana',
        nameEng: 'Awadhesh Premi New Song 2025 | Aankh Ke Kajarwa | Shilpi Raj | New Bhojpuri Song | Bhojpuri Gana',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=FdKBxvrCbAE',
        cover: 'https://i.ytimg.com/vi/FdKBxvrCbAE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBb8MfSk0mhmIRgjyzJMuyqsi5bVA'
    },
    {
        name: '#VIDEO | RANGBAAZ | Khesari Lal Yadav, Shilpi Raj | Priyanka Rai | New Bhojpuri Song 2025',
        nameEng: '#VIDEO | RANGBAAZ | Khesari Lal Yadav, Shilpi Raj | Priyanka Rai | New Bhojpuri Song 2025',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=0WFx6v8tvFg',
        cover: 'https://i.ytimg.com/vi/0WFx6v8tvFg/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBQSx-6B3WfCre4ZlTNZ6YAOq6smw'
    },
    {
        name: '#video | जान मारे झुलनिया ना | #samarsingh | Jaan Mare Jhulaniya Na | #khushbutiwarikt | Lokgeet',
        nameEng: '#video | जान मारे झुलनिया ना | #samarsingh | Jaan Mare Jhulaniya Na | #khushbutiwarikt | Lokgeet',
        artist: 'Samar Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=5E6luMb_R1Q',
        cover: 'https://i.ytimg.com/vi/5E6luMb_R1Q/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCs9dyyBC58P5YJJHCkK293m041LA'
    },
    {
        name: 'Khesari Lal New Song | Nathuniya 2 | New Bhojpuri Song | Bhojpuri Gana | Saiya Bin Nathuniya Ke Dali',
        nameEng: 'Khesari Lal New Song | Nathuniya 2 | New Bhojpuri Song | Bhojpuri Gana | Saiya Bin Nathuniya Ke Dali',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=yOtRJZLILUk',
        cover: 'https://i.ytimg.com/vi/yOtRJZLILUk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAvx6nq7WRlwGd14mfrdp3Y1XBvdg'
    },
    {
        name: '#Video | Nagin Wala Dance | #Neelkamal Singh | नागिन वाला डांस | #नीलकमल सिंह | Bhojpuri hit Song',
        nameEng: '#Video | Nagin Wala Dance | #Neelkamal Singh | नागिन वाला डांस | #नीलकमल सिंह | Bhojpuri hit Song',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=c6Mm2E5uFiw',
        cover: 'https://i.ytimg.com/vi/c6Mm2E5uFiw/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCqWt26nqaT-aQ17ddSbBNtfZmXnQ'
    },
    {
        name: 'Garmi Movie Song | ओढ़नी के कोर | Aashish Yadav, Srishti Bharti | गर्मी | Romantic Movie Song 2025',
        nameEng: 'Garmi Movie Song | ओढ़नी के कोर | Aashish Yadav, Srishti Bharti | गर्मी | Romantic Movie Song 2025',
        artist: 'Badrinath Entertainment',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Sc1S_6Rfv4o',
        cover: 'https://i.ytimg.com/vi/Sc1S_6Rfv4o/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLA_wuVl5zjAUpSMQ135jGkWspQKtw'
    },
    {
        name: '#Video | #Amit Ashik | रायफलवा लेबउ दहेज में | #Srishti Bharti | Rayfalawa Lebau Dahej Me | New Song',
        nameEng: '#Video | #Amit Ashik | रायफलवा लेबउ दहेज में | #Srishti Bharti | Rayfalawa Lebau Dahej Me | New Song',
        artist: 'Mera Magahi',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=hTxAxucFuLQ',
        cover: 'https://i.ytimg.com/vi/hTxAxucFuLQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLClXZLm_s0eD2Qr5M46BLhdAP9Nxw'
    },
    {
        name: 'Khesari Lal Yadav New Song 2026 | Choli Bheej Jata | Shilpi Raj | Ft. Priya Raghuwanshi | New Song',
        nameEng: 'Khesari Lal Yadav New Song 2026 | Choli Bheej Jata | Shilpi Raj | Ft. Priya Raghuwanshi | New Song',
        artist: 'IVY Bhojpuri Bawaal',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=T_qBgY7EqOA',
        cover: 'https://i.ytimg.com/vi/T_qBgY7EqOA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLA7MDzMZBH18WWGAtmRUMFUzL7nNg'
    },
    {
        name: '#Video- रोड प जमीन बा | #Tuntun Yadav & Goldi Yadav | Road Pa Jamin Ba | New Bhojpuri Song 2026',
        nameEng: '#Video- रोड प जमीन बा | #Tuntun Yadav & Goldi Yadav | Road Pa Jamin Ba | New Bhojpuri Song 2026',
        artist: 'TUNTUN YADAV OFFICIAL ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=JnlfLNIQXpQ',
        cover: 'https://i.ytimg.com/vi/JnlfLNIQXpQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLD0tvg5m3QjtFOeLK8XCaf1ortQ0A'
    },
    {
        name: 'New Bhojpuri Song | Khesari Lal New Song Roti Garam | Namrita Malla | Shilpi Raj | Bhojpuri Gana',
        nameEng: 'New Bhojpuri Song | Khesari Lal New Song Roti Garam | Namrita Malla | Shilpi Raj | Bhojpuri Gana',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=mKPz8Gx2Nr0',
        cover: 'https://i.ytimg.com/vi/mKPz8Gx2Nr0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLChXqyYDXGhJek_1evy56QL2pMgWw'
    },
    {
        name: 'POWER STAR PAWAN SINGH - SATRANGI SALWARWA | LATEST BHOJPURI HOLI SONG 2026 FT. MAHIMA SINGH',
        nameEng: 'POWER STAR PAWAN SINGH - SATRANGI SALWARWA | LATEST BHOJPURI HOLI SONG 2026 FT. MAHIMA SINGH',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Ubxc356R6HI',
        cover: 'https://i.ytimg.com/vi/Ubxc356R6HI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBpbds57X_cbJIoPZ7fqXjRK5fuDg'
    },
    {
        name: '#Video | Ahir Ke Dimag | Khesari Lal Yadav, Shilpi Raj | Kajal Kashyap | Bhojpuri Rangdari Song 2026',
        nameEng: '#Video | Ahir Ke Dimag | Khesari Lal Yadav, Shilpi Raj | Kajal Kashyap | Bhojpuri Rangdari Song 2026',
        artist: 'IVY Bhojpuri Dhamaka',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=LJrYwIrwl14',
        cover: 'https://i.ytimg.com/vi/LJrYwIrwl14/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCk_d1IZi8H5lyNPrSlp6y25Hwc1w'
    },
    {
        name: 'आम के स्वाद (4K) #Khesari Lal Yadav | #Shilpi Raj | Ft. Rani | Aam Ke Swad | Superhit #Bhojpuri Song',
        nameEng: 'आम के स्वाद (4K) #Khesari Lal Yadav | #Shilpi Raj | Ft. Rani | Aam Ke Swad | Superhit #Bhojpuri Song',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Lq0xZ9udYxs',
        cover: 'https://i.ytimg.com/vi/Lq0xZ9udYxs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDPZLz0mcES6qoNl2CUOCjjsO0Avg'
    },
    {
        name: '#video | चुवे मोर जवानी | #samarsingh | Chuwe Mor Jawani | #bhojpuri Song 2024',
        nameEng: '#video | चुवे मोर जवानी | #samarsingh | Chuwe Mor Jawani | #bhojpuri Song 2024',
        artist: 'Samar Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=HNWf_f7Wa54',
        cover: 'https://i.ytimg.com/vi/HNWf_f7Wa54/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAxXA2RnaKaH43aalxD9VHeKIBV3g'
    },
    {
        name: '#Video - #Khesari Lal Yadav - गजब तोहार नैना - #Shilpi Raj - Gajab Tohar Naina - Bhojpuri Song -2025',
        nameEng: '#Video - #Khesari Lal Yadav - गजब तोहार नैना - #Shilpi Raj - Gajab Tohar Naina - Bhojpuri Song -2025',
        artist: 'SPEED RECORDS BHOJPURI',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=GpCHhlz7Vlw',
        cover: 'https://i.ytimg.com/vi/GpCHhlz7Vlw/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAt-g6oksR05u1rS8kJ2H5T7ihPgw'
    },
    {
        name: '#Video | Neelkamal Singh New Song | Baalon Mein Gulab | ft. Sweety Mishra | New Bhojpuri Song',
        nameEng: '#Video | Neelkamal Singh New Song | Baalon Mein Gulab | ft. Sweety Mishra | New Bhojpuri Song',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=PGOsY3pQ_1o',
        cover: 'https://i.ytimg.com/vi/PGOsY3pQ_1o/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBtWW9C5j8yv34PfKBObA7AbO644Q'
    },
    {
        name: '#Video | #Pramod Premi Yadav साड़ी कैसे पहिरल जाला | Neelam Giri | Bhojpuri Hit Song 2026',
        nameEng: '#Video | #Pramod Premi Yadav साड़ी कैसे पहिरल जाला | Neelam Giri | Bhojpuri Hit Song 2026',
        artist: 'Zee Music Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=WgAUxZbJDRE',
        cover: 'https://i.ytimg.com/vi/WgAUxZbJDRE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBFEC1l9BfG-opNo2eoeCibuAJZXQ'
    },
    {
        name: '𝗞𝗛𝗘𝗦𝗔𝗥𝗜 𝗟𝗔𝗟 𝗬𝗔𝗗𝗔𝗩 | Laika Niyan Raja Karas  लईका नियन राजा करस | Akanksha Puri | Bhojpuri New Song',
        nameEng: '𝗞𝗛𝗘𝗦𝗔𝗥𝗜 𝗟𝗔𝗟 𝗬𝗔𝗗𝗔𝗩 | Laika Niyan Raja Karas  लईका नियन राजा करस | Akanksha Puri | Bhojpuri New Song',
        artist: 'Zee Music Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=wrYQeYLXiCE',
        cover: 'https://i.ytimg.com/vi/wrYQeYLXiCE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB4v2RMrb7qxi1GemYgSXzEV9TeQw'
    },
    {
        name: 'किशमिश (4K Video) #Khesari Lal Yadav | #Neelam Giri | Kishmish | New Bhojpuri Song 2026 | Wave Music',
        nameEng: 'किशमिश (4K Video) #Khesari Lal Yadav | #Neelam Giri | Kishmish | New Bhojpuri Song 2026 | Wave Music',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=dUBFWAyuOVA',
        cover: 'https://i.ytimg.com/vi/dUBFWAyuOVA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCtlm81q1z6Ga5TCi-Vhz5Q7FDWZg'
    },
    {
        name: '#Video | नाचे खटाल पर | #Aashish Yadav | Nache Khatal Par | #Khushi Kakkar | #Neelam Giri | GMJ',
        nameEng: '#Video | नाचे खटाल पर | #Aashish Yadav | Nache Khatal Par | #Khushi Kakkar | #Neelam Giri | GMJ',
        artist: 'GMJ - Global Music Junction - Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=VSY6b01fC08',
        cover: 'https://i.ytimg.com/vi/VSY6b01fC08/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCuKPdQesy_EnYoKNv3xbnnmZgXOA'
    },
    {
        name: '#Video | नाच रे पतरकी | #Pawan Singh | Nach Re Patarki | Ft :- Shweta Sharma | New Bhojpuri Song',
        nameEng: '#Video | नाच रे पतरकी | #Pawan Singh | Nach Re Patarki | Ft :- Shweta Sharma | New Bhojpuri Song',
        artist: 'PRA Films',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=_MnK0LXg5Hs',
        cover: 'https://i.ytimg.com/vi/_MnK0LXg5Hs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAbaD6FUuAoFFLdCAcc3lhJ89CBbQ'
    },
    {
        name: 'Neelkamal Singh New Song | Kamariya Round Karega | Priyanka | Akanksha Puri | New Bhojpuri Song',
        nameEng: 'Neelkamal Singh New Song | Kamariya Round Karega | Priyanka | Akanksha Puri | New Bhojpuri Song',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=6F_sXop7bnU',
        cover: 'https://i.ytimg.com/vi/6F_sXop7bnU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCi0R2P98QRUxk4e8kxisaftkvHBA'
    },
    {
        name: 'Rajaji Ke Dilwa',
        nameEng: 'Rajaji Ke Dilwa',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=LYkIIc9q6BE',
        cover: 'https://i.ytimg.com/vi/LYkIIc9q6BE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB2HDZGNYWRj0K02TCLZALFkpLV0w'
    },
    {
        name: 'एक बिहारी सौ पे भारी (4K) #Pawan Singh | Ft. Ruba Khan | Ek Bihari 100 Pe Bhari | New #Bhojpuri Song',
        nameEng: 'एक बिहारी सौ पे भारी (4K) #Pawan Singh | Ft. Ruba Khan | Ek Bihari 100 Pe Bhari | New #Bhojpuri Song',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=3lzYLnBtgpk',
        cover: 'https://i.ytimg.com/vi/3lzYLnBtgpk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBsDfblOZeNcHByiJfcpVYi1_lleA'
    },
    {
        name: 'Generator | Pramod Premi Yadav | New Bhojpuri Song | Naya Bhojpuri Ganna',
        nameEng: 'Generator | Pramod Premi Yadav | New Bhojpuri Song | Naya Bhojpuri Ganna',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Kcs0GjQiQAI',
        cover: 'https://i.ytimg.com/vi/Kcs0GjQiQAI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDcpgTHP0MTk-IiY75Wq9Ekohof2Q'
    },
    {
        name: 'टेम्पू के ड्राइवर 2 (4K Video) #Khesari Lal Yadav | Tempu Ke Driver 2 | New Bhojpuri Holi Song 2026',
        nameEng: 'टेम्पू के ड्राइवर 2 (4K Video) #Khesari Lal Yadav | Tempu Ke Driver 2 | New Bhojpuri Holi Song 2026',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=-KQ_6BT81P4',
        cover: 'https://i.ytimg.com/vi/-KQ_6BT81P4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAXzDhFXCi8EKbVSErbcSfOhTAIwg'
    },
    {
        name: 'Dilwa Le Ja Rumaal Me',
        nameEng: 'Dilwa Le Ja Rumaal Me',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=nFDjHuW5u-Q',
        cover: 'https://i.ytimg.com/vi/nFDjHuW5u-Q/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAT_G684NZHjduAdcl20KUz_zrevQ'
    },
    {
        name: '#Video | हेराइल दिल पटना में | #Khesari Lal Yadav | Herail Dil Patna Me | #Priya #Bhojpuri Song 2026',
        nameEng: '#Video | हेराइल दिल पटना में | #Khesari Lal Yadav | Herail Dil Patna Me | #Priya #Bhojpuri Song 2026',
        artist: 'SPEED RECORDS BHOJPURI',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=6HvCTTCYqSg',
        cover: 'https://i.ytimg.com/vi/6HvCTTCYqSg/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBNAwn_xfHNu8O3VJWnfMBRfp1wuQ'
    },
    {
        name: 'Balamuwa Ke Ballam',
        nameEng: 'Balamuwa Ke Ballam',
        artist: 'Samar Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Q8V0FcbG0ik',
        cover: 'https://i.ytimg.com/vi/Q8V0FcbG0ik/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDB-IX8p9fNaSP7yMuzHgcq7t5-cw'
    },
    {
        name: 'Haranawe Dhai Dhai Dabata',
        nameEng: 'Haranawe Dhai Dhai Dabata',
        artist: 'Samar Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=AJFy_LQNB7U',
        cover: 'https://i.ytimg.com/vi/AJFy_LQNB7U/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDnONy33xfyOGE6aN9DtefXQPnC1g'
    },
    {
        name: 'Saiya Sewa Kare',
        nameEng: 'Saiya Sewa Kare',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=pPjz-rOQ2w4',
        cover: 'https://i.ytimg.com/vi/pPjz-rOQ2w4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAWgUzUW7SBGJv6JfzT7Mswil2XVg'
    },
    {
        name: 'TOHRE MEIN RANI HAMAR PRAAN BA | Latest Bhojpuri Song 2025 | Pramod Premi, SHIVANI SINGH Ft. NISHA',
        nameEng: 'TOHRE MEIN RANI HAMAR PRAAN BA | Latest Bhojpuri Song 2025 | Pramod Premi, SHIVANI SINGH Ft. NISHA',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=4bwQC7-9MM8',
        cover: 'https://i.ytimg.com/vi/4bwQC7-9MM8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAUr2ESEaleItz6mKLUyifmc6mPPg'
    },
    {
        name: 'GORI TORI CHUNRI BA LAL LAL 2.0 - Latest Bhojpuri Song 2025 - RITESH PANDEY Ft. NAMRITA MALLA',
        nameEng: 'GORI TORI CHUNRI BA LAL LAL 2.0 - Latest Bhojpuri Song 2025 - RITESH PANDEY Ft. NAMRITA MALLA',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=YkWXO178bFU',
        cover: 'https://i.ytimg.com/vi/YkWXO178bFU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLA7f7IpuCqvAnSEeiV6YHI_uNcwxA'
    },
    {
        name: 'Sadiya',
        nameEng: 'Sadiya',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=gyTcDLtuYT4',
        cover: 'https://i.ytimg.com/vi/gyTcDLtuYT4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAWvmaXAZU6LBL8LcfBuVwgSEivHw'
    },
    {
        name: 'Pagli Dekhave Agarbatti',
        nameEng: 'Pagli Dekhave Agarbatti',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=YAtgKpugpQ4',
        cover: 'https://i.ytimg.com/vi/YAtgKpugpQ4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBDc3WyC0TKZ4BHPlsxnWHjLQt_lQ'
    },
    {
        name: 'Shooter',
        nameEng: 'Shooter',
        artist: 'TUNTUN YADAV OFFICIAL ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=3c7einKV2xk',
        cover: 'https://i.ytimg.com/vi/3c7einKV2xk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB7yoSR4wpxE2HQ1ogp-hGACkDXjA'
    },
    {
        name: 'Payal',
        nameEng: 'Payal',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=OSEO2KlDzuU',
        cover: 'https://i.ytimg.com/vi/OSEO2KlDzuU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLARCgJdvWeGQSkyLvnm5jwYeBMavw'
    },
    {
        name: 'Raja Maharaja Bila Gaile',
        nameEng: 'Raja Maharaja Bila Gaile',
        artist: 'Chandan Chanchal Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=fHh6mnD01Eo',
        cover: 'https://i.ytimg.com/vi/fHh6mnD01Eo/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDdDKXM-s41G9P0okfkV1uVihrbMg'
    },
    {
        name: 'Odhaniya Ae Gori',
        nameEng: 'Odhaniya Ae Gori',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=r8xjolKSPv8',
        cover: 'https://i.ytimg.com/vi/r8xjolKSPv8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAzf1riF5TOhSPlowXqu4TyHq-E9w'
    },
    {
        name: 'Laika Kisan Ke',
        nameEng: 'Laika Kisan Ke',
        artist: 'Pramod Premi Entertainment',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=jBRE6qajtGQ',
        cover: 'https://i.ytimg.com/vi/jBRE6qajtGQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDaCuld5HMFtUysAhLFP6_qC9YfmA'
    },
    {
        name: '#Video | कतल कर डाला | Katal Kar Dala | Chand Jee | Mani Meraj | New Bhojpuri Song | Bhojpuri Gana',
        nameEng: '#Video | कतल कर डाला | Katal Kar Dala | Chand Jee | Mani Meraj | New Bhojpuri Song | Bhojpuri Gana',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=VB0XaohlJmA',
        cover: 'https://i.ytimg.com/vi/VB0XaohlJmA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCXsiWPTCLHot4FnZlGcfed_84mzw'
    },
    {
        name: 'VIDEO - गईल जबसे मिल के | Khesari Lal Yadav | Swati Pandey | New Bhojpuri Superhit Song 2025',
        nameEng: 'VIDEO - गईल जबसे मिल के | Khesari Lal Yadav | Swati Pandey | New Bhojpuri Superhit Song 2025',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=U2fF3ZBP-Zs',
        cover: 'https://i.ytimg.com/vi/U2fF3ZBP-Zs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCA_w0Ei-8oTruNqXfpBEorPbMGrw'
    },
    {
        name: 'Piya Chhod Dihin Na',
        nameEng: 'Piya Chhod Dihin Na',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=9AiO8pxRC8E',
        cover: 'https://i.ytimg.com/vi/9AiO8pxRC8E/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAXtE0Q2LFyY-F-t-cQv35MfSVThA'
    },
    {
        name: 'Raja Rangbaaz',
        nameEng: 'Raja Rangbaaz',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=AzO2QoKPtmQ',
        cover: 'https://i.ytimg.com/vi/AzO2QoKPtmQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCHLDmQfnbe-6zc3vK-b_Htr_OpTQ'
    },
    {
        name: 'Aara Ke Babuaan',
        nameEng: 'Aara Ke Babuaan',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Eh1MANdedEs',
        cover: 'https://i.ytimg.com/vi/Eh1MANdedEs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB_ePaXRYLt9N-KfZUcClsqPTpOyA'
    },
    {
        name: 'Bani Laika',
        nameEng: 'Bani Laika',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=1sN1oEbgkh4',
        cover: 'https://i.ytimg.com/vi/1sN1oEbgkh4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCkU8HB4coTSrwkOu_Yca0GdNKmzg'
    },
    {
        name: 'King VS Queen',
        nameEng: 'King VS Queen',
        artist: 'TUNTUN YADAV OFFICIAL ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=YNCq8hmCj-4',
        cover: 'https://i.ytimg.com/vi/YNCq8hmCj-4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBpdrtxixgLYfJdJOQ7rb9_TrOWIA'
    },
    {
        name: 'Chhod Di Na',
        nameEng: 'Chhod Di Na',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=qbbTj5l3mEM',
        cover: 'https://i.ytimg.com/vi/qbbTj5l3mEM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAVH9q9APaQqynC-NyR1rQ9SKWVAA'
    },
    {
        name: 'Rusa Na Kareja',
        nameEng: 'Rusa Na Kareja',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=VCNpI_jmlLY',
        cover: 'https://i.ytimg.com/vi/VCNpI_jmlLY/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBVnHVkt6beKL8ocoCz17OafDJRYg'
    },
    {
        name: 'Bam Lagatar',
        nameEng: 'Bam Lagatar',
        artist: 'Khushi Kakkar - Topic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=DUEyca-loVU',
        cover: 'https://i.ytimg.com/vi/DUEyca-loVU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAUH3OwRJfIDZAI0kIm4d19US8A-Q'
    },
    {
        name: 'Tharmamiter',
        nameEng: 'Tharmamiter',
        artist: 'Shilpi Raj Hits',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=ADb5xpQaJAo',
        cover: 'https://i.ytimg.com/vi/ADb5xpQaJAo/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAu0NnrKJPTeRbOU8neq4jExRvM1Q'
    },
    {
        name: 'Handsome Hero',
        nameEng: 'Handsome Hero',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=QFqxsyHVxYI',
        cover: 'https://i.ytimg.com/vi/QFqxsyHVxYI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDdV3J0JYT03lj0Z1B7rtoDMvBzgA'
    },
    {
        name: 'Kamar Damage',
        nameEng: 'Kamar Damage',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=rofnZe2lcF0',
        cover: 'https://i.ytimg.com/vi/rofnZe2lcF0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLA0qeEgZgGJPioWA5-KXPuM-QxDww'
    },
    {
        name: 'Kala Chashma Laga Lijiye',
        nameEng: 'Kala Chashma Laga Lijiye',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=aXeUvWR2dW8',
        cover: 'https://i.ytimg.com/vi/aXeUvWR2dW8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCk63hfwZxjeC4XdNTtdM9OjIzkjQ'
    },
    {
        name: 'Arrah Ke Othlali',
        nameEng: 'Arrah Ke Othlali',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=hQ7zg-Pcav0',
        cover: 'https://i.ytimg.com/vi/hQ7zg-Pcav0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB1iHrQkPN36bQeOAaSpZK1TU5MYQ'
    },
    {
        name: 'Karab Na Gulami',
        nameEng: 'Karab Na Gulami',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=9GI4Bu-6Poc',
        cover: 'https://i.ytimg.com/vi/9GI4Bu-6Poc/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAgqnZ16--oqTMCnVoommR8mNgGjw'
    },
    {
        name: 'Khesari Lal Yadav, Shweta Mahara - Pyar Ba Pyar Ba | Shree 420 | प्यार बा प्यार बा | Hit Music Song',
        nameEng: 'Khesari Lal Yadav, Shweta Mahara - Pyar Ba Pyar Ba | Shree 420 | प्यार बा प्यार बा | Hit Music Song',
        artist: 'SRK MUSIC',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=7yKAoXmmc_k',
        cover: 'https://i.ytimg.com/vi/7yKAoXmmc_k/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBSYsrt4rUtBWSTBTbrvTIj67Bl6w'
    },
    {
        name: 'Pape Padi',
        nameEng: 'Pape Padi',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=jImLDvpTTuw',
        cover: 'https://i.ytimg.com/vi/jImLDvpTTuw/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBjBzT-mbLPItGTvWL5Sob2fDLosw'
    },
    {
        name: 'Chhil Debu Ka',
        nameEng: 'Chhil Debu Ka',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=cFlnBFkf1YI',
        cover: 'https://i.ytimg.com/vi/cFlnBFkf1YI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLC5-6ELwGXmGKotO3qh7V1689Dzdw'
    },
    {
        name: 'Mehraru Se Kehu Na Jital Ba',
        nameEng: 'Mehraru Se Kehu Na Jital Ba',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=QBrdVv2jQ5k',
        cover: 'https://i.ytimg.com/vi/QBrdVv2jQ5k/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCiWxlE_GHDawAwGkAlqA6Wm7jg8w'
    },
    {
        name: 'Kamar Turale Pahile',
        nameEng: 'Kamar Turale Pahile',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=DYHLP8czGko',
        cover: 'https://i.ytimg.com/vi/DYHLP8czGko/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAojSA-kjK9IOmnO2r_PiaCYeDACA'
    },
    {
        name: 'Kamar 28',
        nameEng: 'Kamar 28',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=xuywGg12N_o',
        cover: 'https://i.ytimg.com/vi/xuywGg12N_o/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBsQLtY-dgFkhfthkuHnOcw7RikQg'
    },
    {
        name: 'Ghutur Ghutur',
        nameEng: 'Ghutur Ghutur',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=z8Rtct2bJS0',
        cover: 'https://i.ytimg.com/vi/z8Rtct2bJS0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLB6TvNmtz4rQm19uaCLqTLADOUQMA'
    },
    {
        name: 'Tor Dil Hamra Me Dhadkela (From "Duns")',
        nameEng: 'Tor Dil Hamra Me Dhadkela (From "Duns")',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=UhFY10fTar8',
        cover: 'https://i.ytimg.com/vi/UhFY10fTar8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLD3j41Z1ZLqIH2kNd_YaCXjG0J5bA'
    },
    {
        name: 'Othlali Pa',
        nameEng: 'Othlali Pa',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=sB1p5JpxztU',
        cover: 'https://i.ytimg.com/vi/sB1p5JpxztU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLD8qAuwm7DcqwZLT1Uz1REuh8CgXg'
    },
    {
        name: 'Chaal Nababi (From "Godfather")',
        nameEng: 'Chaal Nababi (From "Godfather")',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=otLWNU4yVmM',
        cover: 'https://i.ytimg.com/vi/otLWNU4yVmM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAs_6kPV4i0rR_wBcJBaZAWhO_RKg'
    },
    {
        name: 'Thumka Thumka',
        nameEng: 'Thumka Thumka',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Az43cwj3Ut8',
        cover: 'https://i.ytimg.com/vi/Az43cwj3Ut8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDhWQT9M21zNgqaf6eYXobRpI_j6w'
    },
    {
        name: 'Shaam Hai Dhuan Dhuan',
        nameEng: 'Shaam Hai Dhuan Dhuan',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=tZn666RD0T8',
        cover: 'https://i.ytimg.com/vi/tZn666RD0T8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCAfRuaMg0Q_2_L1h1rU1pGfZTfXQ'
    },
    {
        name: 'Gulari Ke Phool',
        nameEng: 'Gulari Ke Phool',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=5Mp3IBBO7-E',
        cover: 'https://i.ytimg.com/vi/5Mp3IBBO7-E/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAWjJvNzDfqLDhIH3xGX7C-i9H-3w'
    },
    {
        name: 'Saiyan Milal Ladikaiya',
        nameEng: 'Saiyan Milal Ladikaiya',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=HHzrtVsIcPE',
        cover: 'https://i.ytimg.com/vi/HHzrtVsIcPE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAM5WZAlndW4ZC9E1B9fpiHkG5Z5g'
    },
    {
        name: '#Video | बड़े बड़े आम | #Pramod Premi Yadav | #Karishma Kakkar | Bade Bade Aam | New #Bhojpuri Song',
        nameEng: '#Video | बड़े बड़े आम | #Pramod Premi Yadav | #Karishma Kakkar | Bade Bade Aam | New #Bhojpuri Song',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=DWbHTsc_O_I',
        cover: 'https://i.ytimg.com/vi/DWbHTsc_O_I/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLApmb9I_IVwsftwwSkgpjjHaJP3Eg'
    },
    {
        name: 'Hamar Tirchhi Najar',
        nameEng: 'Hamar Tirchhi Najar',
        artist: 'Akshara Singh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=a-zn0UJ8kEA',
        cover: 'https://i.ytimg.com/vi/a-zn0UJ8kEA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBP5Kz0r6yunAUd7rJ2_229R41avQ'
    },
    {
        name: 'Ek Pis Maal',
        nameEng: 'Ek Pis Maal',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=Jg0wiqUFdMk',
        cover: 'https://i.ytimg.com/vi/Jg0wiqUFdMk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAe_O_LNQT7ExuRtGVzs1miChRqPA'
    },
    {
        name: 'Kaari Kaari',
        nameEng: 'Kaari Kaari',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=9c4l69k35ZI',
        cover: 'https://i.ytimg.com/vi/9c4l69k35ZI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBBeydwy5LYTHAprC7KK_uXQGJRUA'
    },
    {
        name: 'Kamar Badhata',
        nameEng: 'Kamar Badhata',
        artist: 'Samar Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=ft9dv0SDDp8',
        cover: 'https://i.ytimg.com/vi/ft9dv0SDDp8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAKCNzeZZ957dglABzLfRJb09UjdA'
    },
    {
        name: 'Bomb Lagelu',
        nameEng: 'Bomb Lagelu',
        artist: 'Neelkamal Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=ierLzph7QC8',
        cover: 'https://i.ytimg.com/vi/ierLzph7QC8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLBztgEv13xicmgE7PZRgdGmyoCeDw'
    },
    {
        name: 'Holi Baad Aake',
        nameEng: 'Holi Baad Aake',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=W6OHoXMwMng',
        cover: 'https://i.ytimg.com/vi/W6OHoXMwMng/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLA4nUlRIw0rZlRnbW6-TeYx63bMrg'
    },
    {
        name: 'Kova Katahal Ke',
        nameEng: 'Kova Katahal Ke',
        artist: 'Samar Singh - Topic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=YueDKuwkNP0',
        cover: 'https://i.ytimg.com/vi/YueDKuwkNP0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDjuHlPzSMT_h_M06kgpqWc6MNVSA'
    },
    {
        name: 'Patni Khojatani',
        nameEng: 'Patni Khojatani',
        artist: 'Release - Topic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=TPuPfHNfAKU',
        cover: 'https://i.ytimg.com/vi/TPuPfHNfAKU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLAtliKJtloiZp_3dBvZt6sl-7wvFg'
    },
    {
        name: 'Mal Na Malpua Ha Raja',
        nameEng: 'Mal Na Malpua Ha Raja',
        artist: 'Ritu Mishra - Topic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=FayggP7s3ME',
        cover: 'https://i.ytimg.com/vi/FayggP7s3ME/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLDEz51HKirMi4k_TtIWOoTTn1j54Q'
    },
    {
        name: 'Bathata Bathata',
        nameEng: 'Bathata Bathata',
        artist: 'Rakesh Mishra Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'bhojpuri',
        src: 'https://music.youtube.com/watch?v=M_pOWXDoPR8',
        cover: 'https://i.ytimg.com/vi/M_pOWXDoPR8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC9xg=&rs=AOn4CLCbQcZC8ybfoN8uMn4mJ0L85IrDAA'
    },
    {
        name: 'DEEWANIYAT Title Track - Ek Deewane Ki Deewaniyat | Harshvardhan Sonam | Vishal ,KaushikGuddu,Kunaal',
        nameEng: 'DEEWANIYAT Title Track - Ek Deewane Ki Deewaniyat | Harshvardhan Sonam | Vishal ,KaushikGuddu,Kunaal',
        artist: 'Play DMF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Qo4IOTAbGAM',
        cover: 'https://i.ytimg.com/vi/Qo4IOTAbGAM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC1lpisA4TEuuFmNWmaMBpeNez8xw'
    },
    {
        name: 'Aavan Jaavan Song | WAR 2 | Hrithik Roshan, Kiara Advani | Pritam, Arijit Singh, Nikhita | Amitabh B',
        nameEng: 'Aavan Jaavan Song | WAR 2 | Hrithik Roshan, Kiara Advani | Pritam, Arijit Singh, Nikhita | Amitabh B',
        artist: 'YRF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=enjkcCdAlXc',
        cover: 'https://i.ytimg.com/vi/enjkcCdAlXc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDXZoZxddrTlG_9h6cQFlinOLyZnA'
    },
    {
        name: 'Mashooqa (Video) Shahid, Kriti, Rashmika | Pritam, Mahmood, Amitabh B, Raghav C, Ruaa K | Cocktail 2',
        nameEng: 'Mashooqa (Video) Shahid, Kriti, Rashmika | Pritam, Mahmood, Amitabh B, Raghav C, Ruaa K | Cocktail 2',
        artist: 'Universal Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=7jMzMXpSOjs',
        cover: 'https://i.ytimg.com/vi/7jMzMXpSOjs/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDzY9s11qIvTLSpvTa6b1-HrwaBKQ'
    },
    {
        name: 'Pardesiya - Param Sundari | Sidharth M, Janhvi K | Sachin-Jigar, Sonu Nigam, Krishnakali, Amitabh B',
        nameEng: 'Pardesiya - Param Sundari | Sidharth M, Janhvi K | Sachin-Jigar, Sonu Nigam, Krishnakali, Amitabh B',
        artist: 'Universal Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=N4wK3NtVRT0',
        cover: 'https://i.ytimg.com/vi/N4wK3NtVRT0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBhGmyDsRlwY97uRi5SjcLQ-0_iJw'
    },
    {
        name: 'Saiyaara Title Song | Ahaan Panday, Aneet Padda | Tanishk Bagchi, Faheem A, Arslan N | Irshad Kamil',
        nameEng: 'Saiyaara Title Song | Ahaan Panday, Aneet Padda | Tanishk Bagchi, Faheem A, Arslan N | Irshad Kamil',
        artist: 'YRF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=BSJa1UytM8w',
        cover: 'https://i.ytimg.com/vi/BSJa1UytM8w/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCH0vQFwFdqX0259nzzhbRAfyl8mw'
    },
    {
        name: 'Gehra Hua | Dhurandhar | Ranveer Singh, Sara Arjun, Shashwat Sachdev, Arijit Singh, Irshad Kamil',
        nameEng: 'Gehra Hua | Dhurandhar | Ranveer Singh, Sara Arjun, Shashwat Sachdev, Arijit Singh, Irshad Kamil',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=GX9x62kFsVU',
        cover: 'https://i.ytimg.com/vi/GX9x62kFsVU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA0AAga-XHU6Es92d0Ps6kRILxSGA'
    },
    {
        name: 'Full Video: Raanjhan | Do Patti | Kriti Sanon, Shaheer Sheikh | Parampara Tandon | Sachet-Parampara',
        nameEng: 'Full Video: Raanjhan | Do Patti | Kriti Sanon, Shaheer Sheikh | Parampara Tandon | Sachet-Parampara',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=lBvbNxiVmZA',
        cover: 'https://i.ytimg.com/vi/lBvbNxiVmZA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDCZN-a6x2fScOBjNLZtrQIIcRK6Q'
    },
    {
        name: 'Lut Gaye (Full Song) Emraan Hashmi, Yukti | Jubin N, Tanishk B, Manoj M | Bhushan K | Radhika-Vinay',
        nameEng: 'Lut Gaye (Full Song) Emraan Hashmi, Yukti | Jubin N, Tanishk B, Manoj M | Bhushan K | Radhika-Vinay',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=sCbbMZ-q4-I',
        cover: 'https://i.ytimg.com/vi/sCbbMZ-q4-I/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAm5OnsRQpQ21bEgv0gLi5qbRxYDQ'
    },
    {
        name: 'Sitaare | Ikkis | Agastya Nanda, Simar Bhatia, Dharmendra Deol, Jaideep A | Arijit Singh, Amitabh B',
        nameEng: 'Sitaare | Ikkis | Agastya Nanda, Simar Bhatia, Dharmendra Deol, Jaideep A | Arijit Singh, Amitabh B',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=nDjloeIB3Pc',
        cover: 'https://i.ytimg.com/vi/nDjloeIB3Pc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDLHBnK1PxycRpWMGjPQzzPinbJig'
    },
    {
        name: 'Dhun Song | Saiyaara | Ahaan Panday, Aneet Padda | Mithoon | Arijit Singh',
        nameEng: 'Dhun Song | Saiyaara | Ahaan Panday, Aneet Padda | Mithoon | Arijit Singh',
        artist: 'YRF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=cUmUOb7j3dc',
        cover: 'https://i.ytimg.com/vi/cUmUOb7j3dc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBsqi9TmFsmeNO_893-LncvJPWXxw'
    },
    {
        name: 'Barbaad Song | Saiyaara | Ahaan Panday, Aneet Padda | The Rish | Jubin Nautiyal',
        nameEng: 'Barbaad Song | Saiyaara | Ahaan Panday, Aneet Padda | The Rish | Jubin Nautiyal',
        artist: 'YRF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=0v5eHPfy5Lk',
        cover: 'https://i.ytimg.com/vi/0v5eHPfy5Lk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDsj46bUw4vMnzdl3vqUMkTzITQJw'
    },
    {
        name: 'ANIMAL:Pehle Bhi Main(Full Video) | Ranbir Kapoor,Tripti Dimri |Sandeep V |Vishal M,Raj S |Bhushan K',
        nameEng: 'ANIMAL:Pehle Bhi Main(Full Video) | Ranbir Kapoor,Tripti Dimri |Sandeep V |Vishal M,Raj S |Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=iAIBF2ngbWY',
        cover: 'https://i.ytimg.com/vi/iAIBF2ngbWY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCNchIGBRbFDSpq5ftRigugNtdHNw'
    },
    {
        name: 'Apna Bana Le - Bhediya | Varun Dhawan, Kriti Sanon| Sachin-Jigar, Arijit Singh, Amitabh Bhattacharya',
        nameEng: 'Apna Bana Le - Bhediya | Varun Dhawan, Kriti Sanon| Sachin-Jigar, Arijit Singh, Amitabh Bhattacharya',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=ElZfdU54Cp8',
        cover: 'https://i.ytimg.com/vi/ElZfdU54Cp8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAas6fzyGKXK9YEiqX0EIe1nSgDfw'
    },
    {
        name: 'Sahiba (Music Video) Jasleen Royal |Vijay Deverakonda Radhikka Madan|Stebin| Priya|Aditya| Sudhanshu',
        nameEng: 'Sahiba (Music Video) Jasleen Royal |Vijay Deverakonda Radhikka Madan|Stebin| Priya|Aditya| Sudhanshu',
        artist: 'Jasleen Royal',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=NW6Dgax2d6I',
        cover: 'https://i.ytimg.com/vi/NW6Dgax2d6I/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBQ-EJFoY0fui6F0ISxDi3ZmrNnPg'
    },
    {
        name: 'Baarish Ban Jaana (Official Video) Payal Dev, Stebin Ben | Hina Khan, Shaheer Sheikh | Kunaal Vermaa',
        nameEng: 'Baarish Ban Jaana (Official Video) Payal Dev, Stebin Ben | Hina Khan, Shaheer Sheikh | Kunaal Vermaa',
        artist: 'Universal Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=KVh4KtUSW3A',
        cover: 'https://i.ytimg.com/vi/KVh4KtUSW3A/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDmGnRCOZwOYGHCktjTlizasq_cjg'
    },
    {
        name: 'BORDER 2: Ghar Kab Aaoge | Sunny Deol | Anu,Mithoon, Sonu, Roop, Arijit, Vishal, Diljit, Javed,Manoj',
        nameEng: 'BORDER 2: Ghar Kab Aaoge | Sunny Deol | Anu,Mithoon, Sonu, Roop, Arijit, Vishal, Diljit, Javed,Manoj',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=lOHVMmZ6n3o',
        cover: 'https://i.ytimg.com/vi/lOHVMmZ6n3o/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA3n0FP5o2n_hCWkWmWYLvtozkf3A'
    },
    {
        name: 'Tere Vaaste | Zara Hatke Zara Bachke | Vicky Kaushal, Sara Ali Khan, Varun J, Sachin-Jigar,Amitabh B',
        nameEng: 'Tere Vaaste | Zara Hatke Zara Bachke | Vicky Kaushal, Sara Ali Khan, Varun J, Sachin-Jigar,Amitabh B',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=X7WXHhokylc',
        cover: 'https://i.ytimg.com/vi/X7WXHhokylc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDXndt3kOuzgFPTm3YIk0aKhkvytQ'
    },
    {
        name: 'ANIMAL: SATRANGA(Song) Ranbir Kapoor,Rashmika|Sandeep V|Arijit,Shreyas P,Siddharth-Garima |Bhushan K',
        nameEng: 'ANIMAL: SATRANGA(Song) Ranbir Kapoor,Rashmika|Sandeep V|Arijit,Shreyas P,Siddharth-Garima |Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=HrnrqYxYrbk',
        cover: 'https://i.ytimg.com/vi/HrnrqYxYrbk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCH_xtr8WZFOKYc1PDBC7wwj6tPwQ'
    },
    {
        name: 'Tum Ho Toh Song | Saiyaara | Ahaan Panday, Aneet Padda | Vishal Mishra, Hansika Pareek | Raj Shekhar',
        nameEng: 'Tum Ho Toh Song | Saiyaara | Ahaan Panday, Aneet Padda | Vishal Mishra, Hansika Pareek | Raj Shekhar',
        artist: 'YRF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=rOUuGvJkBrQ',
        cover: 'https://i.ytimg.com/vi/rOUuGvJkBrQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDX6C_03cPJpuAMsi6UGQUp7d7IPA'
    },
    {
        name: 'Thoda Thoda Pyaar | Sidharth Malhotra,Neha Sharma|Stebin Ben,Nilesh Ahuja,Kumaar|Zee Music Originals',
        nameEng: 'Thoda Thoda Pyaar | Sidharth Malhotra,Neha Sharma|Stebin Ben,Nilesh Ahuja,Kumaar|Zee Music Originals',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=USccSZnS8MQ',
        cover: 'https://i.ytimg.com/vi/USccSZnS8MQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAfVFGWMq1rERnJeKEdrDilQWNfQQ'
    },
    {
        name: 'Tere Ishk Mein (Song) | Dhanush, Kriti S | AR Rahman, Arijit Singh, Irshad K | Aanand LR | Bhushan K',
        nameEng: 'Tere Ishk Mein (Song) | Dhanush, Kriti S | AR Rahman, Arijit Singh, Irshad K | Aanand LR | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=2gWbNcgZFM0',
        cover: 'https://i.ytimg.com/vi/2gWbNcgZFM0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCIACDWPuS4VLUH8mA1dOoawolmHQ'
    },
    {
        name: 'Dunki: O Maahi (Full Video) | Shah Rukh Khan | Taapsee Pannu | Pritam | Arijit Singh | Irshad Kamil',
        nameEng: 'Dunki: O Maahi (Full Video) | Shah Rukh Khan | Taapsee Pannu | Pritam | Arijit Singh | Irshad Kamil',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Etkd-07gnxM',
        cover: 'https://i.ytimg.com/vi/Etkd-07gnxM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBmtS7A_nu59tiyyaG2R6HBXMpEyA'
    },
    {
        name: 'Taaron Ke Shehar Song: Neha Kakkar, Sunny Kaushal | Jubin Nautiyal,Jaani | Bhushan Kumar | Arvindr K',
        nameEng: 'Taaron Ke Shehar Song: Neha Kakkar, Sunny Kaushal | Jubin Nautiyal,Jaani | Bhushan Kumar | Arvindr K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=VAZxSoKb65o',
        cover: 'https://i.ytimg.com/vi/VAZxSoKb65o/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCDEA5wE2xs953zrf0oy95aoq35-g'
    },
    {
        name: 'Deewaana Deewaana (Full Video): Tere Ishk Mein | Dhanush, Kriti | AR Rahman | Aanand LR | Bhushan K',
        nameEng: 'Deewaana Deewaana (Full Video): Tere Ishk Mein | Dhanush, Kriti | AR Rahman | Aanand LR | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=IGti1RTS1wc',
        cover: 'https://i.ytimg.com/vi/IGti1RTS1wc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBrmu2FbFudmbKXSi3ehg9gg-pnJw'
    },
    {
        name: 'Tum Se(Full Video): Shahid, Kriti | Sachin-Jigar,Raghav,Varun,Indraneel |Teri Baaton Mein Uljha Jiya',
        nameEng: 'Tum Se(Full Video): Shahid, Kriti | Sachin-Jigar,Raghav,Varun,Indraneel |Teri Baaton Mein Uljha Jiya',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Nnop2walGmM',
        cover: 'https://i.ytimg.com/vi/Nnop2walGmM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBTLelHYoEyHLVd03iH3o4ivtoo5w'
    },
    {
        name: 'Maskara | Main Vaapas Aaunga |@ARRahman| Imtiaz Ali, Irshad Kamil, Vedang Raina, Nilanjana, Sharvari',
        nameEng: 'Maskara | Main Vaapas Aaunga |@ARRahman| Imtiaz Ali, Irshad Kamil, Vedang Raina, Nilanjana, Sharvari',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=DgKHBJWYpFs',
        cover: 'https://i.ytimg.com/vi/DgKHBJWYpFs/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA7_ocVx7RrPo2W0fLQ291CWXiFLQ'
    },
    {
        name: 'Ishq Sufiyana Lyrical | The Dirty Picture | Emraan Hashmi,Vidya Balan | Vishal - Shekhar',
        nameEng: 'Ishq Sufiyana Lyrical | The Dirty Picture | Emraan Hashmi,Vidya Balan | Vishal - Shekhar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=5RT6QMKJTjQ',
        cover: 'https://i.ytimg.com/vi/5RT6QMKJTjQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB_BkUWLcGg4EnBWVHnpE0_8N1xhA'
    },
    {
        name: 'Tainu Khabar Nahi - Arijit Singh | Munjya | Sharvari, Abhay Verma| Sachin-Jigar,Amitabh Bhattacharya',
        nameEng: 'Tainu Khabar Nahi - Arijit Singh | Munjya | Sharvari, Abhay Verma| Sachin-Jigar,Amitabh Bhattacharya',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=6d5SS0gS5bU',
        cover: 'https://i.ytimg.com/vi/6d5SS0gS5bU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA-PsGHu4rQdmQD5-yc_NpkeuQsRg'
    },
    {
        name: 'SANAM RE Title  Song FULL VIDEO | Pulkit Samrat, Yami Gautam, Urvashi Rautela | Divya Khosla Kumar',
        nameEng: 'SANAM RE Title  Song FULL VIDEO | Pulkit Samrat, Yami Gautam, Urvashi Rautela | Divya Khosla Kumar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=DS-raAyMxl4',
        cover: 'https://i.ytimg.com/vi/DS-raAyMxl4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCxl1hEXJ0tbH2AUCu5ElZm8rz2Gg'
    },
    {
        name: 'Tu Hain Toh Main Hoon | Sky Force | Akshay, Sara, Veer, Tanishk B, Arijit Singh, Afsana,Irshad Kamil',
        nameEng: 'Tu Hain Toh Main Hoon | Sky Force | Akshay, Sara, Veer, Tanishk B, Arijit Singh, Afsana,Irshad Kamil',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=CKJA9blyMUg',
        cover: 'https://i.ytimg.com/vi/CKJA9blyMUg/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAm6fVsqEgIrD-PIoPIIoafroTzHw'
    },
    {
        name: 'Phir Aur Kya Chahiye| Zara Hatke Zara Bachke| Vicky K, Sara Ali K, Arijit Singh,Sachin-Jigar,Amitabh',
        nameEng: 'Phir Aur Kya Chahiye| Zara Hatke Zara Bachke| Vicky K, Sara Ali K, Arijit Singh,Sachin-Jigar,Amitabh',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=8sLS2knUa6Y',
        cover: 'https://i.ytimg.com/vi/8sLS2knUa6Y/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD8zqkmcljlhlYHF4CoN6C9Ig13Tw'
    },
    {
        name: 'Dekhha Tenu - Lyrical Video | Mr. and Mrs. Mahi | Janhvi Kapoor, Rajkummar Rao | Mohammad Faiz |',
        nameEng: 'Dekhha Tenu - Lyrical Video | Mr. and Mrs. Mahi | Janhvi Kapoor, Rajkummar Rao | Mohammad Faiz |',
        artist: 'SonyMusicIndiaVEVO',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=RpE-hVumiDI',
        cover: 'https://i.ytimg.com/vi/RpE-hVumiDI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDtgAQjoIRJBM_Y2OMrbZIcxeBzBw'
    },
    {
        name: 'Yahin Guzaar Doon - Amaal Mallik | Farrhana Bhatt | Shreya Ghoshal | Kunaal Vermaa | Krish Trivedi',
        nameEng: 'Yahin Guzaar Doon - Amaal Mallik | Farrhana Bhatt | Shreya Ghoshal | Kunaal Vermaa | Krish Trivedi',
        artist: 'Amaal Mallik',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=OYGehFnjVc8',
        cover: 'https://i.ytimg.com/vi/OYGehFnjVc8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBCRcxW14f0nMmZEMGyYyMO1fWYCg'
    },
    {
        name: 'Chal Tere Ishq Mein (Female)- Gadar 2 |Utkarsh Sharma,Simratt Kaur |Vishal M,Mithoon,Neeti,Sayeed',
        nameEng: 'Chal Tere Ishq Mein (Female)- Gadar 2 |Utkarsh Sharma,Simratt Kaur |Vishal M,Mithoon,Neeti,Sayeed',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=p_oYiDR6S0E',
        cover: 'https://i.ytimg.com/vi/p_oYiDR6S0E/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDX-w3uNTWnaVF_reo6CtFpM1XZpA'
    },
    {
        name: 'Naina | Crew | Diljit Dosanjh, Ft. Badshah | Tabu, Kareena Kapoor Khan, Kriti Sanon | Raj Ranjodh',
        nameEng: 'Naina | Crew | Diljit Dosanjh, Ft. Badshah | Tabu, Kareena Kapoor Khan, Kriti Sanon | Raj Ranjodh',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=3u6lLWGjFLY',
        cover: 'https://i.ytimg.com/vi/3u6lLWGjFLY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCI82F6GFul9dJawIQz0mftuQMM8A'
    },
    {
        name: 'Manike:Thank God | Nora Fatehi, Sidharth M | Tanishk,Yohani,Jubin,Surya R | Rashmi Virag | Bhushan K',
        nameEng: 'Manike:Thank God | Nora Fatehi, Sidharth M | Tanishk,Yohani,Jubin,Surya R | Rashmi Virag | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=_B6T8O15Ohk',
        cover: 'https://i.ytimg.com/vi/_B6T8O15Ohk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLASm1e6tFmx4BUqUbnOf_d3Wf_lig'
    },
    {
        name: 'Preet Re | Dhadak 2 | Siddhant Chaturvedi, Triptii Dimri | Darshan R, Jonita G, Rochak K, Gurpreet S',
        nameEng: 'Preet Re | Dhadak 2 | Siddhant Chaturvedi, Triptii Dimri | Darshan R, Jonita G, Rochak K, Gurpreet S',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=k6q4lENp434',
        cover: 'https://i.ytimg.com/vi/k6q4lENp434/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA_u2zujWrT7klpr79AlXLRuO8szg'
    },
    {
        name: 'Humsafar Song | Saiyaara | Ahaan Panday | Aneet Padda| Sachet Tandon, Parampara Tandon, Irshad Kamil',
        nameEng: 'Humsafar Song | Saiyaara | Ahaan Panday | Aneet Padda| Sachet Tandon, Parampara Tandon, Irshad Kamil',
        artist: 'YRF',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=D9DiMnlpFK8',
        cover: 'https://i.ytimg.com/vi/D9DiMnlpFK8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBedApWKn9yxysdQE7HYeTRLpja7A'
    },
    {
        name: 'Baaghi 4: Guzaara (Song) | Tiger Shroff, Harnaaz | Josh Brar, Parampara, Kumaar | Sajid N, A. Harsha',
        nameEng: 'Baaghi 4: Guzaara (Song) | Tiger Shroff, Harnaaz | Josh Brar, Parampara, Kumaar | Sajid N, A. Harsha',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=iMi-Cb8RisY',
        cover: 'https://i.ytimg.com/vi/iMi-Cb8RisY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCdlA9nZXHltVq1Y-Bmad7gwgh49Q'
    },
    {
        name: 'Badshah X Arijit Singh - Soulmate (Live Video) | Ek THA RAJA',
        nameEng: 'Badshah X Arijit Singh - Soulmate (Live Video) | Ek THA RAJA',
        artist: 'Badshah',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=k3ijQJjUbTs',
        cover: 'https://i.ytimg.com/vi/k3ijQJjUbTs/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC_mgdlhWaQ-y-hWhduxCjcYZXuwQ'
    },
    {
        name: 'Akhiyaan Gulaab',
        nameEng: 'Akhiyaan Gulaab',
        artist: 'MITRAZ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=lLM6pPrrAvQ',
        cover: 'https://i.ytimg.com/vi/lLM6pPrrAvQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCWRW4NoK3f_WNRnKtFZs1Xvrnpmg'
    },
    {
        name: 'Tum Se Hi Lyrcial | Jab We Met | Kareena Kapoor, Shahid Kapoor | Mohit Chauhan | Pritam',
        nameEng: 'Tum Se Hi Lyrcial | Jab We Met | Kareena Kapoor, Shahid Kapoor | Mohit Chauhan | Pritam',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Cb6wuzOurPc',
        cover: 'https://i.ytimg.com/vi/Cb6wuzOurPc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC4P-9ShO0w7WCGAtR0o9L5_DhFfQ'
    },
    {
        name: 'Endhayya Saami Special Surprise | Ranabaali |Vijay Deverakonda,Rashmika |Rahul Sankrityan |Ajay–Atul',
        nameEng: 'Endhayya Saami Special Surprise | Ranabaali |Vijay Deverakonda,Rashmika |Rahul Sankrityan |Ajay–Atul',
        artist: 'T-Series Telugu',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=yLKKz4-M_y8',
        cover: 'https://i.ytimg.com/vi/yLKKz4-M_y8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC-eToE-_OeTfjMkx2iwZ_cnB0pJw'
    },
    {
        name: 'Video: Mast Nazron Se | Rochak K ft Jubin Nautiyal, Nikita Dutta | Manoj M | Ashish P | Bhushan K',
        nameEng: 'Video: Mast Nazron Se | Rochak K ft Jubin Nautiyal, Nikita Dutta | Manoj M | Ashish P | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Tc8kb5HBNrA',
        cover: 'https://i.ytimg.com/vi/Tc8kb5HBNrA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCLh3bviOEFEXi4i3RojrIrR2Hzeg'
    },
    {
        name: 'Shayad - Love Aaj Kal | Kartik | Sara | Arushi | Pritam | Arijit Singh',
        nameEng: 'Shayad - Love Aaj Kal | Kartik | Sara | Arushi | Pritam | Arijit Singh',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=MJyKN-8UncM',
        cover: 'https://i.ytimg.com/vi/MJyKN-8UncM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCOPPAMn-lPMpgWBOH-IDGKV8J_bg'
    },
    {
        name: 'Ishq Hai (Official Music Video) | Mismatched Season 3 | A Netflix Series | Anurag Saikia',
        nameEng: 'Ishq Hai (Official Music Video) | Mismatched Season 3 | A Netflix Series | Anurag Saikia',
        artist: 'Ishtar Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=BcSejVIxB0E',
        cover: 'https://i.ytimg.com/vi/BcSejVIxB0E/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBbNAg4WWPzkJwdGWt_zAt4sPa6mQ'
    },
    {
        name: 'Metro…In Dino: Zamaana Lage (Song) | Anurag Basu | Pritam | Arijit Singh, Shashwat S | Bhushan Kumar',
        nameEng: 'Metro…In Dino: Zamaana Lage (Song) | Anurag Basu | Pritam | Arijit Singh, Shashwat S | Bhushan Kumar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=UEZm0U6KrfY',
        cover: 'https://i.ytimg.com/vi/UEZm0U6KrfY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBhEWxqfhPMZlE4UeWA8WJsSuO-gA'
    },
    {
        name: 'Banjaara Full Video Song | Ek Villain | Shraddha Kapoor, Siddharth Malhotra',
        nameEng: 'Banjaara Full Video Song | Ek Villain | Shraddha Kapoor, Siddharth Malhotra',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=0NFxcNheoLc',
        cover: 'https://i.ytimg.com/vi/0NFxcNheoLc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB07sWcHPa_EwchDKyUYO2BCT_Mgw'
    },
    {
        name: 'Dunki Drop 2:Lutt Putt Gaya | Shah Rukh Khan,Taapsee |Rajkumar Hirani|Pritam,Arijit,Swanand,IP Singh',
        nameEng: 'Dunki Drop 2:Lutt Putt Gaya | Shah Rukh Khan,Taapsee |Rajkumar Hirani|Pritam,Arijit,Swanand,IP Singh',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=9Z79T_o4v8c',
        cover: 'https://i.ytimg.com/vi/9Z79T_o4v8c/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBnYmkUbpVoUoFrso_LU4K3qNLqOg'
    },
    {
        name: 'Tum Kya Mile - Rocky Aur Rani Kii Prem Kahaani | Ranveer | Alia | Pritam | Amitabh | Arijit | Shreya',
        nameEng: 'Tum Kya Mile - Rocky Aur Rani Kii Prem Kahaani | Ranveer | Alia | Pritam | Amitabh | Arijit | Shreya',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=taRBVfDRukY',
        cover: 'https://i.ytimg.com/vi/taRBVfDRukY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDGv3P_bPgdo7g1GFAMFQVGoUIeOg'
    },
    {
        name: 'DIL WAALE CHOR (Song) | PATI PATNI AUR WOH DO | Ayushmann K| Sara Ali K| Rochak K,Shreya G,Aditya R',
        nameEng: 'DIL WAALE CHOR (Song) | PATI PATNI AUR WOH DO | Ayushmann K| Sara Ali K| Rochak K,Shreya G,Aditya R',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=SzhrbpidTIA',
        cover: 'https://i.ytimg.com/vi/SzhrbpidTIA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBdZ9W6BCebRjgMeouDwJRSwidz_w'
    },
    {
        name: 'Bas Ek Dhadak | Dhadak 2 |Siddhant C,Triptii D|Shreya Ghoshal, Jubin Nautiyal Javed-Mohsin, Rashmi V',
        nameEng: 'Bas Ek Dhadak | Dhadak 2 |Siddhant C,Triptii D|Shreya Ghoshal, Jubin Nautiyal Javed-Mohsin, Rashmi V',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=iUqPfGlg9GQ',
        cover: 'https://i.ytimg.com/vi/iUqPfGlg9GQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB_95DuW0-l33OHQAH9Z07Xqjd0UQ'
    },
    {
        name: 'KHEL KHEL MEIN: DUUR NA KARIN | Akshay Kumar,Vaani,Tanishk,Vishal,Zahrah,Taapse,Ammy,Aditya,Kumaar',
        nameEng: 'KHEL KHEL MEIN: DUUR NA KARIN | Akshay Kumar,Vaani,Tanishk,Vishal,Zahrah,Taapse,Ammy,Aditya,Kumaar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=RaVhSLVg9Bw',
        cover: 'https://i.ytimg.com/vi/RaVhSLVg9Bw/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAUp81AeCkgMgUFj19l9-_rzK60sg'
    },
    {
        name: 'Mehrama - Love Aaj Kal | Kartik | Sara | Pritam | Darshan Raval | Antara',
        nameEng: 'Mehrama - Love Aaj Kal | Kartik | Sara | Pritam | Darshan Raval | Antara',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=HYUpNJJELeE',
        cover: 'https://i.ytimg.com/vi/HYUpNJJELeE/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBZ7zhm1BwZeTNIYxJ97WYZCGw5Sg'
    },
    {
        name: 'Bhool Bhulaiyaa 3: Jaana Samjho Na (Song) Kartik Aaryan, Triptii, Aditya R, Tulsi K, Lijo, DJ Chetas',
        nameEng: 'Bhool Bhulaiyaa 3: Jaana Samjho Na (Song) Kartik Aaryan, Triptii, Aditya R, Tulsi K, Lijo, DJ Chetas',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=LaJqBhfcrhQ',
        cover: 'https://i.ytimg.com/vi/LaJqBhfcrhQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB_HM1WY5fkC1IVRD2Q1vHvejxKgA'
    },
    {
        name: 'Kya Kamaal Hai | Main Vaapas Aaunga |@diljitdosanjh @ARRahman, Imtiaz Ali, Irshad K,Vedang, Sharvari',
        nameEng: 'Kya Kamaal Hai | Main Vaapas Aaunga |@diljitdosanjh @ARRahman, Imtiaz Ali, Irshad K,Vedang, Sharvari',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=DELSFv0g7q0',
        cover: 'https://i.ytimg.com/vi/DELSFv0g7q0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLASioVXFzmspYGF11mVyI_34N-zGA'
    },
    {
        name: 'Aaj Sajeya | Alaya F | Goldie Sohel | Punit Malhotra | Official Video |#SneakerSong | Dharma 2.0',
        nameEng: 'Aaj Sajeya | Alaya F | Goldie Sohel | Punit Malhotra | Official Video |#SneakerSong | Dharma 2.0',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=8mYeTuzBQr4',
        cover: 'https://i.ytimg.com/vi/8mYeTuzBQr4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBj0WUtNQk3onCoqTIms3iI7xSBPg'
    },
    {
        name: 'Koi Naa | Bhool Chuk Maaf | Rajkummar Rao, Wamiqa Gabbi | Tanishk, Irshad, Shreya, Harnoor, Gifty',
        nameEng: 'Koi Naa | Bhool Chuk Maaf | Rajkummar Rao, Wamiqa Gabbi | Tanishk, Irshad, Shreya, Harnoor, Gifty',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=jdqUfW21vAY',
        cover: 'https://i.ytimg.com/vi/jdqUfW21vAY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCfQUpcfwVYK5iEvyIfqg3Y4njd3w'
    },
    {
        name: 'FIGHTER: Ishq Jaisa Kuch Song, Hrithik, Deepika, Vishal-Sheykhar, Shilpa, Kumaar, Bosco-Caesar',
        nameEng: 'FIGHTER: Ishq Jaisa Kuch Song, Hrithik, Deepika, Vishal-Sheykhar, Shilpa, Kumaar, Bosco-Caesar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Y8RDVRKMf_Y',
        cover: 'https://i.ytimg.com/vi/Y8RDVRKMf_Y/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAeeyRFJe-gvhGG7K2TcfQx5Sidjw'
    },
    {
        name: 'YODHA: Zindagi Tere Naam (Song) | Sidharth Malhotra, Raashii Khanna | Vishal Mishra',
        nameEng: 'YODHA: Zindagi Tere Naam (Song) | Sidharth Malhotra, Raashii Khanna | Vishal Mishra',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Kn9FJsNOaUU',
        cover: 'https://i.ytimg.com/vi/Kn9FJsNOaUU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBnx41s19KCY7Uou2x7yYIXHABo2w'
    },
    {
        name: 'Soch Na Sake FULL VIDEO SONG | AIRLIFT | Akshay Kumar, Nimrat Kaur | Arijit Singh, Tulsi Kumar',
        nameEng: 'Soch Na Sake FULL VIDEO SONG | AIRLIFT | Akshay Kumar, Nimrat Kaur | Arijit Singh, Tulsi Kumar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=MRtRcTfszjY',
        cover: 'https://i.ytimg.com/vi/MRtRcTfszjY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA_k0_JqzVrexS7HIlhFIwk9swozg'
    },
    {
        name: 'Bheegi Saree - Param Sundari | Sidharth, Janhvi | Sachin-Jigar, Adnan Sami, Shreya Ghoshal, Amitabh',
        nameEng: 'Bheegi Saree - Param Sundari | Sidharth, Janhvi | Sachin-Jigar, Adnan Sami, Shreya Ghoshal, Amitabh',
        artist: 'Universal Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Aa2ZpTBmzlw',
        cover: 'https://i.ytimg.com/vi/Aa2ZpTBmzlw/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYrRU4afKwIznlWkXmpUsNX8c6QA'
    },
    {
        name: 'Kyaa Baat Haii 2.0 | Govinda Naam Mera | Vicky, Kiara | Harrdy, Tanishk, Nikhita, Jaani, B Praak',
        nameEng: 'Kyaa Baat Haii 2.0 | Govinda Naam Mera | Vicky, Kiara | Harrdy, Tanishk, Nikhita, Jaani, B Praak',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=7CNeqA9PBYE',
        cover: 'https://i.ytimg.com/vi/7CNeqA9PBYE/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCAtBQjc8qIUCO4lxhRnF_ZwKnK-w'
    },
    {
        name: 'Full Song: Mere Sohneya | Kabir Singh | Shahid K, Kiara A, Sandeep V | Sachet - Parampara | Irshad K',
        nameEng: 'Full Song: Mere Sohneya | Kabir Singh | Shahid K, Kiara A, Sandeep V | Sachet - Parampara | Irshad K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Njq4A5DAqRw',
        cover: 'https://i.ytimg.com/vi/Njq4A5DAqRw/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCTvN5tk0qOxQmrBHY9FRFNLE_FtQ'
    },
    {
        name: 'Tu Hai | Official Music Video | Darshan Raval | Neha Sharma | Prakriti Giri | Naushad Khan',
        nameEng: 'Tu Hai | Official Music Video | Darshan Raval | Neha Sharma | Prakriti Giri | Naushad Khan',
        artist: 'Indie Music Label',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=7E3xekt0QFc',
        cover: 'https://i.ytimg.com/vi/7E3xekt0QFc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAhIk8UWcPZ93I3Buz7tj3dMpVwYw'
    },
    {
        name: 'Sajna - Darshan Raval, Dharal Surelia (Official Video)',
        nameEng: 'Sajna - Darshan Raval, Dharal Surelia (Official Video)',
        artist: 'DarshanRavalDZ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=YkjOuYP8wjc',
        cover: 'https://i.ytimg.com/vi/YkjOuYP8wjc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC-FrZRpWmUVlIp39Y586kymkN81A'
    },
    {
        name: 'Atif A: Dekhte Dekhte Lyrical | Batti Gul Meter Chalu | Shahid K Shraddha | Nusrat Saab Rochak Manoj',
        nameEng: 'Atif A: Dekhte Dekhte Lyrical | Batti Gul Meter Chalu | Shahid K Shraddha | Nusrat Saab Rochak Manoj',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=jBQpGiubj0c',
        cover: 'https://i.ytimg.com/vi/jBQpGiubj0c/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACCbGAed83OgO-y1zyElode20gQg'
    },
    {
        name: 'Jaanam | Bad Newz | Vicky Kaushal | Triptii Dimri | Vishal Mishra',
        nameEng: 'Jaanam | Bad Newz | Vicky Kaushal | Triptii Dimri | Vishal Mishra',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Ujb2c508yw0',
        cover: 'https://i.ytimg.com/vi/Ujb2c508yw0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDRyWJtQBqwFNcgpl5ybjb7Mu0BpA'
    },
    {
        name: 'CRAKK: Jeena Haraam (Song) | Vidyut Jammwal, Nora Fatehi | Tanishk Bagchi | Vishal Mishra,Shilpa Rao',
        nameEng: 'CRAKK: Jeena Haraam (Song) | Vidyut Jammwal, Nora Fatehi | Tanishk Bagchi | Vishal Mishra,Shilpa Rao',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=NxfzbXTBE2Y',
        cover: 'https://i.ytimg.com/vi/NxfzbXTBE2Y/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDfkOAUWIYguBf6yI5PqqMplHU8AA'
    },
    {
        name: 'O Meri Laila - Lyrical | Laila Majnu | Jyotica Tangri | Avinash Tiwary & Tripti Dimri',
        nameEng: 'O Meri Laila - Lyrical | Laila Majnu | Jyotica Tangri | Avinash Tiwary & Tripti Dimri',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=ThPinA3THas',
        cover: 'https://i.ytimg.com/vi/ThPinA3THas/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCUJOH_BRbgi8nr2mC5Qexle3bSBA'
    },
    {
        name: 'Aawaara Angaara: Tere Ishk Mein | Dhanush, Kriti S |AR Rahman, Faheem, Irshad| Aanand LR | Bhushan K',
        nameEng: 'Aawaara Angaara: Tere Ishk Mein | Dhanush, Kriti S |AR Rahman, Faheem, Irshad| Aanand LR | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=BMwDUXLhHLY',
        cover: 'https://i.ytimg.com/vi/BMwDUXLhHLY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB46zwP6zMIQdExkw9xvc1VO1j1jg'
    },
    {
        name: 'ANIMAL: HUA MAIN (Song) | Ranbir Kapoor | Rashmika M | Sandeep V | Raghav,Manoj M | Bhushan K',
        nameEng: 'ANIMAL: HUA MAIN (Song) | Ranbir Kapoor | Rashmika M | Sandeep V | Raghav,Manoj M | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=5V04DETPF0o',
        cover: 'https://i.ytimg.com/vi/5V04DETPF0o/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC3R3yXyYC46Xc7u78mtVs4yW3GhQ'
    },
    {
        name: 'Tu Hain Toh - Lyric Video|Mr. & Mrs. Mahi| Rajkummar, Janhvi | Hunny, Bunny, Sagar',
        nameEng: 'Tu Hain Toh - Lyric Video|Mr. & Mrs. Mahi| Rajkummar, Janhvi | Hunny, Bunny, Sagar',
        artist: 'SonyMusicIndiaVEVO',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=4R2WjSSPkBU',
        cover: 'https://i.ytimg.com/vi/4R2WjSSPkBU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDTZy6eSccnDjpPCCz9TB0hC4BuEQ'
    },
    {
        name: 'Dil(Lyrical):Ek Villain Returns| John,Disha,Arjun,Tara,Raghav,Kaushik-Guddu | Mohit,Ektaa |Bhushan K',
        nameEng: 'Dil(Lyrical):Ek Villain Returns| John,Disha,Arjun,Tara,Raghav,Kaushik-Guddu | Mohit,Ektaa |Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=NgjERPTaC4Y',
        cover: 'https://i.ytimg.com/vi/NgjERPTaC4Y/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA0_eP4Os-gOC7egvcUQEJOi3zktQ'
    },
    {
        name: 'Galliyan Returns Song: Ek Villain Returns | John,Disha,Arjun,Tara | Ankit T,Manoj M, Mohit S,Ektaa K',
        nameEng: 'Galliyan Returns Song: Ek Villain Returns | John,Disha,Arjun,Tara | Ankit T,Manoj M, Mohit S,Ektaa K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=fzOPc-VtcTE',
        cover: 'https://i.ytimg.com/vi/fzOPc-VtcTE/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAIrClxgUBmmFBX--w2Oct-Flt_uw'
    },
    {
        name: 'Kyun Mazaa Aa Raha Hai | BANDAR | Vishal Mishra, Bobby Deol, Sanya M, Sapna, Saba,Nikhil D, Anurag K',
        nameEng: 'Kyun Mazaa Aa Raha Hai | BANDAR | Vishal Mishra, Bobby Deol, Sanya M, Sapna, Saba,Nikhil D, Anurag K',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=FdChjDznKsY',
        cover: 'https://i.ytimg.com/vi/FdChjDznKsY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDaNGCnjvLnwcTd5pGi7Ok0mavNJg'
    },
    {
        name: 'Jaadui (Song) Tu Jhoothi Main Makkaar | Ranbir, Shraddha | Pritam | Jubin Nautiyal | Amitabh B',
        nameEng: 'Jaadui (Song) Tu Jhoothi Main Makkaar | Ranbir, Shraddha | Pritam | Jubin Nautiyal | Amitabh B',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=qNSv9I0Flac',
        cover: 'https://i.ytimg.com/vi/qNSv9I0Flac/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLActrS9n3rtYJtp0HsjYattyVn1Xw'
    },
    {
        name: 'Metro…In Dino: Aur Mohabbat Kitni Karoon (Song) | Anurag B | Pritam, Arijit S, Sandeep S | Bhushan K',
        nameEng: 'Metro…In Dino: Aur Mohabbat Kitni Karoon (Song) | Anurag B | Pritam, Arijit S, Sandeep S | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=9FdcRExAIi8',
        cover: 'https://i.ytimg.com/vi/9FdcRExAIi8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDxAwkTmSBGSP4kXJLIH6wj25wbHA'
    },
    {
        name: 'Sanu Ek Pal Chain Video | Raid | Ajay Devgn | Ileana D\'Cruz| Tanishk B Rahat Fateh Ali Khan Manoj M',
        nameEng: 'Sanu Ek Pal Chain Video | Raid | Ajay Devgn | Ileana D\'Cruz| Tanishk B Rahat Fateh Ali Khan Manoj M',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=13z2kF6TiCc',
        cover: 'https://i.ytimg.com/vi/13z2kF6TiCc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAOodZ0HXmRyXC2rtug4lkaaQtXRA'
    },
    {
        name: '"Kabhi Jo Badal Barse" Song Video Jackpot | Arijit Singh | Sachiin J Joshi, Sunny Leone',
        nameEng: '"Kabhi Jo Badal Barse" Song Video Jackpot | Arijit Singh | Sachiin J Joshi, Sunny Leone',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=RazuWp5kSHk',
        cover: 'https://i.ytimg.com/vi/RazuWp5kSHk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA7wdpW6ICbRrfkSS61AYgY1z9sAQ'
    },
    {
        name: 'Qayde Se',
        nameEng: 'Qayde Se',
        artist: 'Arijit Singh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Z25GNhpajyY',
        cover: 'https://i.ytimg.com/vi/Z25GNhpajyY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDrDBdgmNvjGJvrCz38NCEn4cdNLA'
    },
    {
        name: 'Naseeb Se (Video) SatyaPrem Ki Katha | Kartik, Kiara | Sameer V, Sajid N, Namah | Payal D, Vishal M',
        nameEng: 'Naseeb Se (Video) SatyaPrem Ki Katha | Kartik, Kiara | Sameer V, Sajid N, Namah | Payal D, Vishal M',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=Sk0DsJuJ_y8',
        cover: 'https://i.ytimg.com/vi/Sk0DsJuJ_y8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBdbK48hraVEf2dJnFQNXn2TlxpJw'
    },
    {
        name: 'PHIR KABHI Full Video Song | M.S. DHONI -THE UNTOLD STORY |Arijit Singh| Sushant Singh Disha Patani',
        nameEng: 'PHIR KABHI Full Video Song | M.S. DHONI -THE UNTOLD STORY |Arijit Singh| Sushant Singh Disha Patani',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=qVHaXD7zHDQ',
        cover: 'https://i.ytimg.com/vi/qVHaXD7zHDQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCgWUwq00QTmCFogYNvbmUQsxtbcw'
    },
    {
        name: 'Chahun Main Ya Naa (Lyrical) | Aashiqui 2 | Arijit Singh | Aditya K, Shraddha K | Palak M',
        nameEng: 'Chahun Main Ya Naa (Lyrical) | Aashiqui 2 | Arijit Singh | Aditya K, Shraddha K | Palak M',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=jazrixVDB3o',
        cover: 'https://i.ytimg.com/vi/jazrixVDB3o/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDQHN8_pwB-Z1wpRIch_wexvFq1cQ'
    },
    {
        name: '\'Tu Hai Ki Nahi\' FULL VIDEO Song | Roy | Ankit Tiwari | Ranbir Kapoor, Jacqueline Fernandez, Tseries',
        nameEng: '\'Tu Hai Ki Nahi\' FULL VIDEO Song | Roy | Ankit Tiwari | Ranbir Kapoor, Jacqueline Fernandez, Tseries',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=61floBUAiTY',
        cover: 'https://i.ytimg.com/vi/61floBUAiTY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAAdiwLTfQQG3_ljuqkBjOoZStQww'
    },
    {
        name: 'Ishq Mein | Nadaaniyan | Khushi Kapoor, Ibrahim Ali Khan | Sachin-Jigar, Sachet, Asees, Amitabh',
        nameEng: 'Ishq Mein | Nadaaniyan | Khushi Kapoor, Ibrahim Ali Khan | Sachin-Jigar, Sachet, Asees, Amitabh',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=hrr41U4fj54',
        cover: 'https://i.ytimg.com/vi/hrr41U4fj54/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCRBWCmK1gA2QqbB_AB1qL6NCdJ_g'
    },
    {
        name: 'Padmaavat: Ek Dil Ek Jaan Video Song | Deepika Padukone | Shahid Kapoor | Sanjay Leela Bhansali',
        nameEng: 'Padmaavat: Ek Dil Ek Jaan Video Song | Deepika Padukone | Shahid Kapoor | Sanjay Leela Bhansali',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=c64I9HNpiOY',
        cover: 'https://i.ytimg.com/vi/c64I9HNpiOY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB0QLMYtRM82fXfN0ZzuZsrYCsxzg'
    },
    {
        name: 'Saat Samundar Paar | TMMTMTTM | Kartik Aaryan | Ananya Panday | Karan Nawani | Quick Style |25th Dec',
        nameEng: 'Saat Samundar Paar | TMMTMTTM | Kartik Aaryan | Ananya Panday | Karan Nawani | Quick Style |25th Dec',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=TDOxWAMYAvY',
        cover: 'https://i.ytimg.com/vi/TDOxWAMYAvY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD0SljjLZvbX_fIHv-qLJyaS9rtpw'
    },
    {
        name: 'Mere Bina Full Video - Crook| Emraan Hashmi, Neha Sharma | Nikhil D\'Souza | Pritam | Mukesh Bhatt',
        nameEng: 'Mere Bina Full Video - Crook| Emraan Hashmi, Neha Sharma | Nikhil D\'Souza | Pritam | Mukesh Bhatt',
        artist: 'SonyMusicIndiaVEVO',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=XvUSsh3gdO4',
        cover: 'https://i.ytimg.com/vi/XvUSsh3gdO4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDWDT83iDFabAZ2wbu1LhcTR_KApA'
    },
    {
        name: 'BORDER 2: Ishq Da Chehra | Sunny Deol, Varun D, Diljit Dosanjh, Ahan S | Sachet - Parampara, Kausar',
        nameEng: 'BORDER 2: Ishq Da Chehra | Sunny Deol, Varun D, Diljit Dosanjh, Ahan S | Sachet - Parampara, Kausar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=JdN1huLEYpY',
        cover: 'https://i.ytimg.com/vi/JdN1huLEYpY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDGAOElMpx-xE1H0BeMOcqlwAC2hg'
    },
    {
        name: 'Haan Ke Haan (From "Maharaj")',
        nameEng: 'Haan Ke Haan (From "Maharaj")',
        artist: 'Monali Thakur',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=g7u8-XivAbk',
        cover: 'https://i.ytimg.com/vi/g7u8-XivAbk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBM16bcmq5IhAEyogR2dVQle_bBBA'
    },
    {
        name: 'Rubaroo | Dacoit | Faheem Abdullah, Chinmayi Sreepada | Bheems, Ritesh | Adivi Sesh, Mrunal Thakur',
        nameEng: 'Rubaroo | Dacoit | Faheem Abdullah, Chinmayi Sreepada | Bheems, Ritesh | Adivi Sesh, Mrunal Thakur',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=gWOoqKKtkvg',
        cover: 'https://i.ytimg.com/vi/gWOoqKKtkvg/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLARk6rccgDVcOfAfuCjgQFv7P-qgQ'
    },
    {
        name: 'Raabta',
        nameEng: 'Raabta',
        artist: 'Pritam',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=piUHBTXsoiY',
        cover: 'https://i.ytimg.com/vi/piUHBTXsoiY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBLtNa4f_YbEcDZEWohZybIDmNIkg'
    },
    {
        name: 'Rasiya - Brahmāstra | Amitabh B | Ranbir Kapoor | Alia Bhatt | Pritam | Amitabh | Tushar | Shreya',
        nameEng: 'Rasiya - Brahmāstra | Amitabh B | Ranbir Kapoor | Alia Bhatt | Pritam | Amitabh | Tushar | Shreya',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=ZIihoTi4pzI',
        cover: 'https://i.ytimg.com/vi/ZIihoTi4pzI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDbAihZ8ZEihu6QoD9TkYqEaQIk4w'
    },
    {
        name: 'Main Rang Sharbaton Ka',
        nameEng: 'Main Rang Sharbaton Ka',
        artist: 'Pritam',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=cE4atI_v-Z0',
        cover: 'https://i.ytimg.com/vi/cE4atI_v-Z0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB88xRfKXy-xN1tyA13qUHiXB2OzQ'
    },
    {
        name: 'Jab Tu Sajan | Aap Jaisa Koi | R. Madhavan, Fatima Sana Shaikh | Rochak Kohli,Mohit Chauhan,Gurpreet',
        nameEng: 'Jab Tu Sajan | Aap Jaisa Koi | R. Madhavan, Fatima Sana Shaikh | Rochak Kohli,Mohit Chauhan,Gurpreet',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=YyPgjaD4ctU',
        cover: 'https://i.ytimg.com/vi/YyPgjaD4ctU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBlwItDvISzdqXAR7SWd5Y7RLML1w'
    },
    {
        name: 'Bolna - Kapoor & Sons | Sidharth Malhotra | Alia Bhatt | Arijit Singh | Asees | Tanishk',
        nameEng: 'Bolna - Kapoor & Sons | Sidharth Malhotra | Alia Bhatt | Arijit Singh | Asees | Tanishk',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=AJ-7X6cvOhY',
        cover: 'https://i.ytimg.com/vi/AJ-7X6cvOhY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLB-3lpWhZ00RYfFDbyMiukEssd6BQ'
    },
    {
        name: 'Nain Ta Heere (Video) JugJugg Jeeyo | Varun, Kiara | Vishal S | Guru Randhawa, Asees K | Bhushan K',
        nameEng: 'Nain Ta Heere (Video) JugJugg Jeeyo | Varun, Kiara | Vishal S | Guru Randhawa, Asees K | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=1lmSuckzzJ0',
        cover: 'https://i.ytimg.com/vi/1lmSuckzzJ0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD-x3IIDsz_N9f1sAYnf3qY_zxSRg'
    },
    {
        name: 'Kasturi | Amar Prem Ki Prem Kahani | Arijit Singh | Prasad S | Kunaal V | Jio Cinema',
        nameEng: 'Kasturi | Amar Prem Ki Prem Kahani | Arijit Singh | Prasad S | Kunaal V | Jio Cinema',
        artist: 'Times Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'romantic',
        src: 'https://music.youtube.com/watch?v=9R3qF-j5gZ4',
        cover: 'https://i.ytimg.com/vi/9R3qF-j5gZ4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDe-tooTRCEVQWVHC0jbSjyspqnxw'
    },
    {
        name: 'Shubh - Moves (360° Music Video)',
        nameEng: 'Shubh - Moves (360° Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=tlkb3cLfaOQ',
        cover: 'https://i.ytimg.com/vi/tlkb3cLfaOQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAE_ndGHnpk-EtrNfqyzzdDzuTswA'
    },
    {
        name: 'Diljit Dosanjh : Morni (Official Music Video) Tru-Skool : Channi Nattan',
        nameEng: 'Diljit Dosanjh : Morni (Official Music Video) Tru-Skool : Channi Nattan',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=5meceygQZ-s',
        cover: 'https://i.ytimg.com/vi/5meceygQZ-s/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBGQ5pPgUcnl40ywHGxDNNgEwCPoA'
    },
    {
        name: 'TAKE NOTES ( Official Audio) Sidhu Moose Wala  | Latest Punjabi Songs 2025',
        nameEng: 'TAKE NOTES ( Official Audio) Sidhu Moose Wala  | Latest Punjabi Songs 2025',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=EdxguQAXeoU',
        cover: 'https://i.ytimg.com/vi/EdxguQAXeoU/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLB3Ht9M1xsruVGSij5JySA9YNHPeA'
    },
    {
        name: 'AP Dhillon & Shinda Kahlon - STFU (Official Audio)',
        nameEng: 'AP Dhillon & Shinda Kahlon - STFU (Official Audio)',
        artist: 'APDHILLON',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=tDMuhR3CgGM',
        cover: 'https://i.ytimg.com/vi/tDMuhR3CgGM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCVgFxRtxf7SxnG9QgOuzwlLQRGdw'
    },
    {
        name: 'LOW FADE (Music Video) KARAN AUJLA',
        nameEng: 'LOW FADE (Music Video) KARAN AUJLA',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=3j7bhOvW6jw',
        cover: 'https://i.ytimg.com/vi/3j7bhOvW6jw/hqdefault.jpg?sqp=-oaymwE6CNACELwBSFXyq4qpAywIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhXIGUoZTAPuALzGA==&rs=AOn4CLAfrlDO3UP2iGUz2QS1r0QoWRP8Cw'
    },
    {
        name: 'WAVY (OFFICIAL VIDEO) KARAN AUJLA | LATEST PUNJABI SONGS 2024',
        nameEng: 'WAVY (OFFICIAL VIDEO) KARAN AUJLA | LATEST PUNJABI SONGS 2024',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=XTp5jaRU3Ws',
        cover: 'https://i.ytimg.com/vi/XTp5jaRU3Ws/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAlzfxkZuqnWFhoHN4Et_MvQI-HDQ'
    },
    {
        name: 'Shubh - Supreme (Official Music Video)',
        nameEng: 'Shubh - Supreme (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=AX1zRInC_TA',
        cover: 'https://i.ytimg.com/vi/AX1zRInC_TA/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLD74hfQKUzUuqIwQikDo182uPOW0g'
    },
    {
        name: 'Shubh - Cheques (Official Music Video)',
        nameEng: 'Shubh - Cheques (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=4tywp83zkmk',
        cover: 'https://i.ytimg.com/vi/4tywp83zkmk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBDiQJxo6LTy1brJGZOJD2lstsY7Q'
    },
    {
        name: 'Diljit Dosanjh : Dealer (Official Music Video) Virk Andaaz : Da Future',
        nameEng: 'Diljit Dosanjh : Dealer (Official Music Video) Virk Andaaz : Da Future',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=YwtvQ23_-34',
        cover: 'https://i.ytimg.com/vi/YwtvQ23_-34/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCChorPX99b3XBmxFFAlM74arH8GQ'
    },
    {
        name: 'BROWN MUNDE - AP DHILLON | GURINDER GILL | SHINDA KAHLON (Official Music Video)',
        nameEng: 'BROWN MUNDE - AP DHILLON | GURINDER GILL | SHINDA KAHLON (Official Music Video)',
        artist: 'APDHILLON',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=VNs_cCtdbPc',
        cover: 'https://i.ytimg.com/vi/VNs_cCtdbPc/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBjAfPCGH87gtz0I1bKAj6nkWy8ag'
    },
    {
        name: 'Winning Speech (Music Video) Karan Aujla | Mxrci | Latest Punjabi Songs 2024',
        nameEng: 'Winning Speech (Music Video) Karan Aujla | Mxrci | Latest Punjabi Songs 2024',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=vsWxs1tuwDk',
        cover: 'https://i.ytimg.com/vi/vsWxs1tuwDk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAjkFJU1N5VT-6DWWa3WyE6v95yqw'
    },
    {
        name: 'At Peace (Official Video) Karan Aujla | Latest Punjabi Songs 2025',
        nameEng: 'At Peace (Official Video) Karan Aujla | Latest Punjabi Songs 2025',
        artist: 'Rehaan Records',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=jVVwYXV22zg',
        cover: 'https://i.ytimg.com/vi/jVVwYXV22zg/hqdefault.jpg?sqp=-oaymwE6CNACELwBSFXyq4qpAywIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhyIFAoPjAPuALzGA==&rs=AOn4CLDYHQYFh_zJINMIUTpU-gitOWjvCA'
    },
    {
        name: 'THE LAST RIDE - Offical Video |  Sidhu Moose Wala | Wazir Patar',
        nameEng: 'THE LAST RIDE - Offical Video |  Sidhu Moose Wala | Wazir Patar',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=6xoB4ZiKKn0',
        cover: 'https://i.ytimg.com/vi/6xoB4ZiKKn0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBVRn9HbORg75n4opNNLa3cJzzhIg'
    },
    {
        name: 'Diljit Dosanjh: Lalkaara (Video) Feat. Sultaan | GHOST | Intense, Raj Ranjodh',
        nameEng: 'Diljit Dosanjh: Lalkaara (Video) Feat. Sultaan | GHOST | Intense, Raj Ranjodh',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=-mgGnx1p3b8',
        cover: 'https://i.ytimg.com/vi/-mgGnx1p3b8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLB2bF0NSPQKwVxihSw9bC5hKin6SQ'
    },
    {
        name: 'Shubh - King Shit (Official Audio)',
        nameEng: 'Shubh - King Shit (Official Audio)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=d2ofxg8pHfQ',
        cover: 'https://i.ytimg.com/vi/d2ofxg8pHfQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCTwLKjKP_2d-xkH9Kmn4tH2jW9VQ'
    },
    {
        name: 'NEVER FOLD : Sidhu Moose Wala | Sunny Malton | SOE | Official Visual Video | New Song 2022',
        nameEng: 'NEVER FOLD : Sidhu Moose Wala | Sunny Malton | SOE | Official Visual Video | New Song 2022',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=-CJ3_0vyzNs',
        cover: 'https://i.ytimg.com/vi/-CJ3_0vyzNs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLA8eZh9h2dLIFwqJu9RnQdj7CZT4Q'
    },
    {
        name: '52 Bars  (Official Video) Karan Aujla | Ikky | Four You EP | First Song | Latest Punjabi Songs 2023',
        nameEng: '52 Bars  (Official Video) Karan Aujla | Ikky | Four You EP | First Song | Latest Punjabi Songs 2023',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=4DfVxVeqk2o',
        cover: 'https://i.ytimg.com/vi/4DfVxVeqk2o/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCTFEGN3RpOj7q693DRtl7qf1vDGQ'
    },
    {
        name: 'TOP FELLA (MUSIC VIDEO) KARAN AUJLA | MXRCI | Latest Punjabi Songs 2026',
        nameEng: 'TOP FELLA (MUSIC VIDEO) KARAN AUJLA | MXRCI | Latest Punjabi Songs 2026',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=V1aGtu68hC4',
        cover: 'https://i.ytimg.com/vi/V1aGtu68hC4/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBaOeyH9gVUGVnT4OuIKDFGxtX8Gg'
    },
    {
        name: 'LOCK  (MUSIC VIDEO) SIDHU MOOSE WALA  | THE KIDD  | NAVKARAN BRAR',
        nameEng: 'LOCK  (MUSIC VIDEO) SIDHU MOOSE WALA  | THE KIDD  | NAVKARAN BRAR',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=_wfrNbLguWw',
        cover: 'https://i.ytimg.com/vi/_wfrNbLguWw/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAF1tIUMyDz12XnVtnDu6CSvcADKA'
    },
    {
        name: 'DAKU | INDERPAL MOGA | CHANI NATTAN | NEW PUNJABI SONG | LATEST PUNJABI SONG 2022 |Daku Ik number da',
        nameEng: 'DAKU | INDERPAL MOGA | CHANI NATTAN | NEW PUNJABI SONG | LATEST PUNJABI SONG 2022 |Daku Ik number da',
        artist: 'Chani Nattan',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=WOdnRhWeHoY',
        cover: 'https://i.ytimg.com/vi/WOdnRhWeHoY/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBMsPhJg3NoaPAlpiPAJVKMSlDyMw'
    },
    {
        name: '0008 (Official Audio) Sidhu Moose Wala  |  Latest Punjabi Songs 2025',
        nameEng: '0008 (Official Audio) Sidhu Moose Wala  |  Latest Punjabi Songs 2025',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=uKAPYLvDJFQ',
        cover: 'https://i.ytimg.com/vi/uKAPYLvDJFQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLB-IL-Zlfczp8iS1e98C8MbHefdvw'
    },
    {
        name: 'Goin Off (Official Video) Karan Aujla | Mxrci | Latest Punjabi Songs 2024',
        nameEng: 'Goin Off (Official Video) Karan Aujla | Mxrci | Latest Punjabi Songs 2024',
        artist: 'Rehaan Records',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=pLQw0DbubdM',
        cover: 'https://i.ytimg.com/vi/pLQw0DbubdM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAXHzB-ik7pwpPndfedSGHUj6X1-Q'
    },
    {
        name: 'Mercy - Badshah Feat. Lauren Gottlieb | Official Music Video | Latest Hit Song 2017',
        nameEng: 'Mercy - Badshah Feat. Lauren Gottlieb | Official Music Video | Latest Hit Song 2017',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=Jyst8oIHOAY',
        cover: 'https://i.ytimg.com/vi/Jyst8oIHOAY/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLADD7g250JFlVmrdjHoe2QJ6SR_rA'
    },
    {
        name: 'Shubh - Bars (Official Music Video)',
        nameEng: 'Shubh - Bars (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=4L5lAqvf--c',
        cover: 'https://i.ytimg.com/vi/4L5lAqvf--c/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCK4yWRN7Ra90Ccs8WpD5LF1Bk8Dg'
    },
    {
        name: 'On Top (Full Video) Karan Aujla | Yeah Proof | New Punjabi Songs 2022',
        nameEng: 'On Top (Full Video) Karan Aujla | Yeah Proof | New Punjabi Songs 2022',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=aFWDOFg7X2A',
        cover: 'https://i.ytimg.com/vi/aFWDOFg7X2A/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLD_x3ufvMPaNz9CY8wCOv1_QZalmg'
    },
    {
        name: 'Shubh - Still Rollin (Official Music Video)',
        nameEng: 'Shubh - Still Rollin (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=0mCVpUDCkEk',
        cover: 'https://i.ytimg.com/vi/0mCVpUDCkEk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCxowds2xEqyEnXBSirZwrDpnbjlg'
    },
    {
        name: 'Obsessed - Riar Saab, @AbhijaySharma | Official Music Video',
        nameEng: 'Obsessed - Riar Saab, @AbhijaySharma | Official Music Video',
        artist: 'Riar Saab',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=ZAp3xJ7GsY8',
        cover: 'https://i.ytimg.com/vi/ZAp3xJ7GsY8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCgXubxbfB_aIeJLnY1dAMmsF4_BQ'
    },
    {
        name: 'SIFAR SAFAR (Music Video) KARAN AUJLA  |  LATEST PUNJABI SONGS 2024',
        nameEng: 'SIFAR SAFAR (Music Video) KARAN AUJLA  |  LATEST PUNJABI SONGS 2024',
        artist: 'Rehaan Records',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=TU1HQnU_9ME',
        cover: 'https://i.ytimg.com/vi/TU1HQnU_9ME/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCLWjgHA6e5EAHLMw1WSR9htldkSA'
    },
    {
        name: 'Shubh - MVP (Official Music Video)',
        nameEng: 'Shubh - MVP (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=gP4k_iruyAM',
        cover: 'https://i.ytimg.com/vi/gP4k_iruyAM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAQgbs5I560vuokwhMe7hFvMxaIeQ'
    },
    {
        name: 'Drippy (Official Video) | Sidhu Moose Wala | Mxrci | AR Paisley',
        nameEng: 'Drippy (Official Video) | Sidhu Moose Wala | Mxrci | AR Paisley',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=5ZKLM5pNoGQ',
        cover: 'https://i.ytimg.com/vi/5ZKLM5pNoGQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCFVxFkPxVkNo3P7PWmdGvR3SvgNg'
    },
    {
        name: 'NEAL (Official Audio) Sidhu Moose Wala  | Latest Punjabi Songs 2025',
        nameEng: 'NEAL (Official Audio) Sidhu Moose Wala  | Latest Punjabi Songs 2025',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=TP0pxZ1EszM',
        cover: 'https://i.ytimg.com/vi/TP0pxZ1EszM/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDIhx5rELT7tFqb1S3o6WAazVGKbQ'
    },
    {
        name: 'Shubh - Elevated (Official Music Video)',
        nameEng: 'Shubh - Elevated (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=I1nX5EuvwzE',
        cover: 'https://i.ytimg.com/vi/I1nX5EuvwzE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAQbGozdXJaDbBRRrphloY51Gy7gA'
    },
    {
        name: 'Rebel (Official Audio) Cheema Y | Gur Sidhu',
        nameEng: 'Rebel (Official Audio) Cheema Y | Gur Sidhu',
        artist: 'Brown Town Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=rw7PqrBzn90',
        cover: 'https://i.ytimg.com/vi/rw7PqrBzn90/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCbXXgI4XMvjoSZ98fxAeIMKEQYoA'
    },
    {
        name: 'Putt Jatt Da (Official Video) | Simiran Kaur Dhadli | Desi Trap Music | Barinder Dhapai',
        nameEng: 'Putt Jatt Da (Official Video) | Simiran Kaur Dhadli | Desi Trap Music | Barinder Dhapai',
        artist: 'Simiran Kaur Dhadli',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=l10GDH4rUac',
        cover: 'https://i.ytimg.com/vi/l10GDH4rUac/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAioWmq4LhjR_O6CmQ-nzEDXbMoww'
    },
    {
        name: 'Shubh - Aura (Official Audio)',
        nameEng: 'Shubh - Aura (Official Audio)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=bsvmj3521Vs',
        cover: 'https://i.ytimg.com/vi/bsvmj3521Vs/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBwMuVhydks-4bhxvKLNo7czgOC4w'
    },
    {
        name: '410 (OFFICIAL VIDEO) SIDHU MOOSE WALA | SUNNY MALTON  |  Latest New Punjabi Songs 2024',
        nameEng: '410 (OFFICIAL VIDEO) SIDHU MOOSE WALA | SUNNY MALTON  |  Latest New Punjabi Songs 2024',
        artist: 'Sunny Malton',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=F9gq_0HXoRI',
        cover: 'https://i.ytimg.com/vi/F9gq_0HXoRI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDvSYXvynu2bP4QXFZq_iyG6FfM9w'
    },
    {
        name: 'We Rollin (Official Video) - Shubh | Rubbal GTR',
        nameEng: 'We Rollin (Official Video) - Shubh | Rubbal GTR',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=hV8EGTjzD2s',
        cover: 'https://i.ytimg.com/vi/hV8EGTjzD2s/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDIWnUjnMSaDYMtE6p5t0utHrjVag'
    },
    {
        name: 'Shubh - Buckle Up (Official Music Video)',
        nameEng: 'Shubh - Buckle Up (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=UKInLPwr7wk',
        cover: 'https://i.ytimg.com/vi/UKInLPwr7wk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBz6kwf-Q9hgzMr8xpfgOl0XYueYQ'
    },
    {
        name: 'CHORNI (Official Video) SIDHU MOOSE WALA | DIVINE | NAVKARAN BRAR',
        nameEng: 'CHORNI (Official Video) SIDHU MOOSE WALA | DIVINE | NAVKARAN BRAR',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=seEO3--Sy3c',
        cover: 'https://i.ytimg.com/vi/seEO3--Sy3c/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLA0SiwIdt3CLWse0vZuJYoyBVbv6A'
    },
    {
        name: 'Nazare (Official Song) Gur Sidhu Ft. Cheema Y | Kaptaan | Punjabi Song',
        nameEng: 'Nazare (Official Song) Gur Sidhu Ft. Cheema Y | Kaptaan | Punjabi Song',
        artist: 'Brown Town Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=4jyD5k-Y7Nc',
        cover: 'https://i.ytimg.com/vi/4jyD5k-Y7Nc/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLApeMbtuBs9TgnsRwr0BByUB3Tmbw'
    },
    {
        name: 'Dr Zeus - Woofer Official Song | Snoop Dogg | Zora Randhawa | Nargis Fakhri',
        nameEng: 'Dr Zeus - Woofer Official Song | Snoop Dogg | Zora Randhawa | Nargis Fakhri',
        artist: 'BeingU Studios',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=u5lxsBjCGc0',
        cover: 'https://i.ytimg.com/vi/u5lxsBjCGc0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDABR4BV3T70qKN77npcuHv4JaRBA'
    },
    {
        name: 'Shubh - Bandana (Official Music Video)',
        nameEng: 'Shubh - Bandana (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=j2zxCw3voU8',
        cover: 'https://i.ytimg.com/vi/j2zxCw3voU8/hqdefault.jpg?sqp=-oaymwE6CNACELwBSFXyq4qpAywIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhyIFkoOzAPuALzGA==&rs=AOn4CLCc6u_YcilwkUgc8T9X9jgduVAYsw'
    },
    {
        name: 'OLD MONEY | AP DHILLON | SALMAN KHAN | SANJAY DUTT | SHINDA KAHLON (Official Music Video)',
        nameEng: 'OLD MONEY | AP DHILLON | SALMAN KHAN | SANJAY DUTT | SHINDA KAHLON (Official Music Video)',
        artist: 'APDHILLON',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=-K-WY0WRT48',
        cover: 'https://i.ytimg.com/vi/-K-WY0WRT48/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCAtHDSmjhnYNCrwAb5IsvsqBo4ww'
    },
    {
        name: 'Shubh - Safety Off (Official Music Video)',
        nameEng: 'Shubh - Safety Off (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=Y5HIqjf3rek',
        cover: 'https://i.ytimg.com/vi/Y5HIqjf3rek/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLA0jyo0SENn2VBxIjQXI6IeTBd7fA'
    },
    {
        name: 'Gangsta - Karan Aujla Ft. YG | Rupan Bal | Yeah Proof (Official Music Video)',
        nameEng: 'Gangsta - Karan Aujla Ft. YG | Rupan Bal | Yeah Proof (Official Music Video)',
        artist: 'Rehaan Records',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=doVZWonpAF0',
        cover: 'https://i.ytimg.com/vi/doVZWonpAF0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCMZ-dIdMolAFj6sEOTUEVj8Cgreg'
    },
    {
        name: 'Attach (Music Video) Sidhu Moose Wala | Steel Banglez ft Fredo',
        nameEng: 'Attach (Music Video) Sidhu Moose Wala | Steel Banglez ft Fredo',
        artist: 'Sidhu Moose Wala',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=t14j6XVGCSo',
        cover: 'https://i.ytimg.com/vi/t14j6XVGCSo/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAz6ztPOMczVcebXfBvgO-RjCwqYw'
    },
    {
        name: 'Hot Shit I Arjan Dhillon I Aveera Singh I Chobar I Brown Studios',
        nameEng: 'Hot Shit I Arjan Dhillon I Aveera Singh I Chobar I Brown Studios',
        artist: 'Brown Studios',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=q1eNnYacKX0',
        cover: 'https://i.ytimg.com/vi/q1eNnYacKX0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAbt9XmX030O0f7WLAg0fzIHQnTYQ'
    },
    {
        name: 'True Stories -  AP Dhillon | Shinda Kahlon (Official Music Video)',
        nameEng: 'True Stories -  AP Dhillon | Shinda Kahlon (Official Music Video)',
        artist: 'APDHILLON',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=-wFTG_f-W4c',
        cover: 'https://i.ytimg.com/vi/-wFTG_f-W4c/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDK6U-Ufu8xwkd6VzaQH1_XWsbAVw'
    },
    {
        name: 'Death Row - NINJA (Official Video) J Hind -  Deep Jandu - Latest Punjabi Songs',
        nameEng: 'Death Row - NINJA (Official Video) J Hind -  Deep Jandu - Latest Punjabi Songs',
        artist: 'Ninja Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=0hP_JY_APq0',
        cover: 'https://i.ytimg.com/vi/0hP_JY_APq0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDoVVBwNJb3PYXZdBODugMSCcpSrw'
    },
    {
        name: 'Shubh - OG (Official Music Video)',
        nameEng: 'Shubh - OG (Official Music Video)',
        artist: 'SHUBH',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=oUOdKwzuvX0',
        cover: 'https://i.ytimg.com/vi/oUOdKwzuvX0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDrAqT6ZesYYzDvZA99k1_b1zyX0g'
    },
    {
        name: 'Whats POPPIN [Official MV] Ninja - Deep Jandu - Gora - Sunny Randhawa',
        nameEng: 'Whats POPPIN [Official MV] Ninja - Deep Jandu - Gora - Sunny Randhawa',
        artist: 'Ninja Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=SltiQDBcTM0',
        cover: 'https://i.ytimg.com/vi/SltiQDBcTM0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCFuGOM-K_7tROKTBiXz9Btk5IKwA'
    },
    {
        name: 'Same Beef',
        nameEng: 'Same Beef',
        artist: 'BOHEMIA',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=34d2f8TYkaE',
        cover: 'https://i.ytimg.com/vi/34d2f8TYkaE/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCkiXEooJD_wRgv2ZX51Q5Tfem91w'
    },
    {
        name: 'DRIVE THRU - Parmish Verma ft Wazir Patar | Victory Lap (Official Music Video)',
        nameEng: 'DRIVE THRU - Parmish Verma ft Wazir Patar | Victory Lap (Official Music Video)',
        artist: 'Parmish Verma',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=aBNEUgcJCtQ',
        cover: 'https://i.ytimg.com/vi/aBNEUgcJCtQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCpOIBXVx7zxZ0jduSeB4f0MpUzaQ'
    },
    {
        name: 'Glorious I Arjan Dhillon I Chobar I Brown Studios',
        nameEng: 'Glorious I Arjan Dhillon I Chobar I Brown Studios',
        artist: 'Brown Studios',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=hGia1sD2lCI',
        cover: 'https://i.ytimg.com/vi/hGia1sD2lCI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCIfSqXHWRXPa6OUp-uPTn5GxymTQ'
    },
    {
        name: 'HIGH EARNING (FULL VIDEO) Tarsem Jassar | Wazir Patar | Punjabi song 2025',
        nameEng: 'HIGH EARNING (FULL VIDEO) Tarsem Jassar | Wazir Patar | Punjabi song 2025',
        artist: 'VehliJantaRecords',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=v-GTbz3wUbg',
        cover: 'https://i.ytimg.com/vi/v-GTbz3wUbg/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAXV8XEnss-gtlhNcxxx5iK9ju6fQ'
    },
    {
        name: 'GUCCI SCARF - Parmish Verma Ft. Kulbir Jhinjer | VICTORY LAP',
        nameEng: 'GUCCI SCARF - Parmish Verma Ft. Kulbir Jhinjer | VICTORY LAP',
        artist: 'Parmish Verma',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=FI33aFp_LII',
        cover: 'https://i.ytimg.com/vi/FI33aFp_LII/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCnIqGXY5G96dMQWWlcC-vzJkuWbA'
    },
    {
        name: 'Yeah Naah (Full Video) Karan Aujla I Ikky | Latest Punjabi Songs 2023',
        nameEng: 'Yeah Naah (Full Video) Karan Aujla I Ikky | Latest Punjabi Songs 2023',
        artist: 'Rehaan Records',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=i_JPpUiOc2Y',
        cover: 'https://i.ytimg.com/vi/i_JPpUiOc2Y/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAeKPi6lQdibjB9l_OfbjrxwKjH-w'
    },
    {
        name: 'Hall of Fame - Jerry (Official Music Video) | New punjabi song 2025',
        nameEng: 'Hall of Fame - Jerry (Official Music Video) | New punjabi song 2025',
        artist: 'Jerry',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=cSV30FbKp9c',
        cover: 'https://i.ytimg.com/vi/cSV30FbKp9c/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCQsasI9mw_a2d-aDPogMPscK02UA'
    },
    {
        name: 'ON TOP 2',
        nameEng: 'ON TOP 2',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=OtITesKvRS8',
        cover: 'https://i.ytimg.com/vi/OtITesKvRS8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAkNDZqFpZ3oPluo68he-LLqeGylg'
    },
    {
        name: 'HISAAB - DIVINE, KARAN AUJLA | Official Music Video',
        nameEng: 'HISAAB - DIVINE, KARAN AUJLA | Official Music Video',
        artist: 'DIVINE',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=vJvp7i5fLas',
        cover: 'https://i.ytimg.com/vi/vJvp7i5fLas/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDG8QtCIY8eA4-3DLhSojCfRMK3Ow'
    },
    {
        name: 'AP Dhillon - 315 (feat. Shinda Kahlon & Jazzy B) (Official Audio)',
        nameEng: 'AP Dhillon - 315 (feat. Shinda Kahlon & Jazzy B) (Official Audio)',
        artist: 'APDHILLON',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=HfYzeyxNH6U',
        cover: 'https://i.ytimg.com/vi/HfYzeyxNH6U/hqdefault.jpg?sqp=-oaymwE6CNACELwBSFXyq4qpAywIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhlIFAoOzAPuALzGA==&rs=AOn4CLD49k2QoEcV9k97TW11KfVkkNetsQ'
    },
    {
        name: 'Jaz Dhami - Zulfa feat. Dr Zeus (Yasmine, Shortie & Fateh) [Official video]',
        nameEng: 'Jaz Dhami - Zulfa feat. Dr Zeus (Yasmine, Shortie & Fateh) [Official video]',
        artist: 'Jaz Dhami',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=P6YJy2fmJ1o',
        cover: 'https://i.ytimg.com/vi/P6YJy2fmJ1o/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDu57VQIRiTTdbXQhu9isrvjpAD4g'
    },
    {
        name: 'RAFTAAR x PRABH DEEP - TRAP PRAA (Explicit Warning) | PRAA | Official Video',
        nameEng: 'RAFTAAR x PRABH DEEP - TRAP PRAA (Explicit Warning) | PRAA | Official Video',
        artist: 'Raftaar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=QqyuVF1u7_Y',
        cover: 'https://i.ytimg.com/vi/QqyuVF1u7_Y/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLD0HNhVl_TBpZvS24p15A-k41wTTw'
    },
    {
        name: 'War Anthem (Official MV) Ninja - Alfaaz - Wazir Patar - GAG Studioz - Roop Bhullar',
        nameEng: 'War Anthem (Official MV) Ninja - Alfaaz - Wazir Patar - GAG Studioz - Roop Bhullar',
        artist: 'Ninja Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=gylZrza-ZTQ',
        cover: 'https://i.ytimg.com/vi/gylZrza-ZTQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAAOKv5N_1_lApT_gAuHlaVwKz3hw'
    },
    {
        name: 'Patiala Flow | Parmish Verma | Laddi Chahal | Y Hate? EP | #punjabisong 2024',
        nameEng: 'Patiala Flow | Parmish Verma | Laddi Chahal | Y Hate? EP | #punjabisong 2024',
        artist: 'Parmish Verma',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=CzYc-vKw8XQ',
        cover: 'https://i.ytimg.com/vi/CzYc-vKw8XQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBjc765pQxevDmAeVu9Y3_H54eCew'
    },
    {
        name: 'Diljit Dosanjh: Muhammad Ali (Official Video) NLE Choppa',
        nameEng: 'Diljit Dosanjh: Muhammad Ali (Official Video) NLE Choppa',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=Pp_WF-oJINg',
        cover: 'https://i.ytimg.com/vi/Pp_WF-oJINg/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDWfZAdt2LH2ZZnb0yd5wsvxYvCkw'
    },
    {
        name: 'Ammy Virk x DIVINE - Busy Getting Paid (Official Video)',
        nameEng: 'Ammy Virk x DIVINE - Busy Getting Paid (Official Video)',
        artist: 'Ammy Virk',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=8bcVQYTQTFI',
        cover: 'https://i.ytimg.com/vi/8bcVQYTQTFI/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAinu0aZJCogQ4o6ajBSHDIA4W54g'
    },
    {
        name: 'Yaar Mere (Official Video) - Parmish Verma x @raftaarmusic  | Y Hate EP',
        nameEng: 'Yaar Mere (Official Video) - Parmish Verma x @raftaarmusic  | Y Hate EP',
        artist: 'Parmish Verma',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=83bZvdFtLHo',
        cover: 'https://i.ytimg.com/vi/83bZvdFtLHo/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDfDxyF-GliRJVNhSSUzbgpeJDoyA'
    },
    {
        name: 'Brownprint',
        nameEng: 'Brownprint',
        artist: 'APDHILLON',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=53Psh57W4y8',
        cover: 'https://i.ytimg.com/vi/53Psh57W4y8/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAmIGPS3IOAh_W4FP43sAQlzb0UMQ'
    },
    {
        name: 'Pistol (Official Audio) Advisory | Diljit Dosanjh ft.Amrit Maan',
        nameEng: 'Pistol (Official Audio) Advisory | Diljit Dosanjh ft.Amrit Maan',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=SkQz6OzT85w',
        cover: 'https://i.ytimg.com/vi/SkQz6OzT85w/hqdefault.jpg?sqp=-oaymwE6CNACELwBSFXyq4qpAywIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARgcIGUoOTAPuALzGA==&rs=AOn4CLCdKxIb7nGwO_juepi0uARriti5OQ'
    },
    {
        name: 'RAFTAAR x BADSHAH -  RAASHAH (Explicit Warning) | Hard Drive Vol. 1 | Official Visualiser',
        nameEng: 'RAFTAAR x BADSHAH -  RAASHAH (Explicit Warning) | Hard Drive Vol. 1 | Official Visualiser',
        artist: 'Raftaar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=KkFNTbGk_y0',
        cover: 'https://i.ytimg.com/vi/KkFNTbGk_y0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAZbfzw1n6lwOxfbZ0PcGCpXMmH4A'
    },
    {
        name: 'Diljit Dosanjh: Aroma (Audio) The Call Of Panjab | Tru-Skool | Raj Ranjodh',
        nameEng: 'Diljit Dosanjh: Aroma (Audio) The Call Of Panjab | Tru-Skool | Raj Ranjodh',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=OQWKRVJURMc',
        cover: 'https://i.ytimg.com/vi/OQWKRVJURMc/hqdefault.jpg?sqp=-oaymwE6CNACELwBSFXyq4qpAywIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhlIEkoQzAPuALzGA==&rs=AOn4CLCd1wP65zzImk5DxidsXhuKATdlEA'
    },
    {
        name: 'Bond Of Majha : Roop Bhullar ft Amrit Randhawa | SKY Digital |New Punjabi Song@Roopbhullaroffical',
        nameEng: 'Bond Of Majha : Roop Bhullar ft Amrit Randhawa | SKY Digital |New Punjabi Song@Roopbhullaroffical',
        artist: 'Roop Bhullar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=dVIGgLstmnQ',
        cover: 'https://i.ytimg.com/vi/dVIGgLstmnQ/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCD7JUAajn08E9GIA1BlTJAcf6LUw'
    },
    {
        name: '2 WAYS (Lyrical Video) Tarsem Jassar | Wazir Patar | Azaad 4L | Punjabi song 2025',
        nameEng: '2 WAYS (Lyrical Video) Tarsem Jassar | Wazir Patar | Azaad 4L | Punjabi song 2025',
        artist: 'VehliJantaRecords',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=PUT16VBbNi0',
        cover: 'https://i.ytimg.com/vi/PUT16VBbNi0/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLBkriCJD4oOBkHGGsF7wXpuV7DgFw'
    },
    {
        name: 'ASSAULT',
        nameEng: 'ASSAULT',
        artist: 'Jassa Dhillon',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=kHluuK6fHqk',
        cover: 'https://i.ytimg.com/vi/kHluuK6fHqk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLDXtVSGLp6OlZRIXnAEGm3IN7FL_Q'
    },
    {
        name: 'Singhsta, Sikander Kahlon - License [Official Audio] 2025',
        nameEng: 'Singhsta, Sikander Kahlon - License [Official Audio] 2025',
        artist: 'SINGHSTA',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=A7tgL_gRjCc',
        cover: 'https://i.ytimg.com/vi/A7tgL_gRjCc/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCUQvoEK14wx3-dMJxD2SZUou5i4Q'
    },
    {
        name: 'Wazir patar - AMG | WZR TANK',
        nameEng: 'Wazir patar - AMG | WZR TANK',
        artist: 'WAZIR PATAR',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=HpJdoesCsUk',
        cover: 'https://i.ytimg.com/vi/HpJdoesCsUk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLCHySVZ_cCOwiHh7haVXtpjjTSlhA'
    },
    {
        name: 'Mid Air Freeverse',
        nameEng: 'Mid Air Freeverse',
        artist: 'SunSunnykhez - Topic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'panjabi',
        src: 'https://music.youtube.com/watch?v=CUdrCrHD-Mk',
        cover: 'https://i.ytimg.com/vi/CUdrCrHD-Mk/hqdefault.jpg?sqp=-oaymwEgCNACELwBSFXyq4qpAxIIARUAAIhCGAFwAcABBrgC8xg=&rs=AOn4CLAdy4Gmxnhsr5u51gTXnR41L5wOdA'
    },
    {
        name: 'Dilbar (From "Satyameva Jayate")',
        nameEng: 'Dilbar (From "Satyameva Jayate")',
        artist: 'Neha Kakkar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=7uSj-x6EIUE',
        cover: 'https://i.ytimg.com/vi/7uSj-x6EIUE/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDGYTyLdIRF5ndcvgfAPmJbITLbig'
    },
    {
        name: 'Taras (From "Munjya")',
        nameEng: 'Taras (From "Munjya")',
        artist: 'Sachin Jigar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=XtPK901WkQ0',
        cover: 'https://i.ytimg.com/vi/XtPK901WkQ0/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAXHYO0mJ3Cfnty2oejNufOP9wSOg'
    },
    {
        name: 'Choli Ke Peeche (From "Crew")',
        nameEng: 'Choli Ke Peeche (From "Crew")',
        artist: 'Diljit Dosanjh',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=2xI9zQnjp1A',
        cover: 'https://i.ytimg.com/vi/2xI9zQnjp1A/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCFXixgY1ajufEQPvRVF95r-LKgsQ'
    },
    {
        name: 'Aayi Nai',
        nameEng: 'Aayi Nai',
        artist: 'Sachin Jigar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=SlIsPzF-LKo',
        cover: 'https://i.ytimg.com/vi/SlIsPzF-LKo/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA2nmfpFRNNMTY5T_HbkoMZG0Yqow'
    },
    {
        name: 'Tauba Tauba (From "Bad Newz")',
        nameEng: 'Tauba Tauba (From "Bad Newz")',
        artist: 'Karan Aujla',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=N6_EvGT0ZfM',
        cover: 'https://i.ytimg.com/vi/N6_EvGT0ZfM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAIp_tyenda_12bSqz87sDhFqzdpw'
    },
    {
        name: 'Shararat | Dhurandhar | Ranveer, Aditya Dhar, Shashwat, Jasmine, Madhubanti, Ayesha, Krystle',
        nameEng: 'Shararat | Dhurandhar | Ranveer, Aditya Dhar, Shashwat, Jasmine, Madhubanti, Ayesha, Krystle',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=YyepU5ztLf4',
        cover: 'https://i.ytimg.com/vi/YyepU5ztLf4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLApSZ4Aa5ayzynV4U3En6PxQ3frMg'
    },
    {
        name: 'Chunnari Chunnari - Let’s Go | Hai Jawani Toh Ishq Hona Hai | Varun, Mrunal, Pooja | Akshay & IP',
        nameEng: 'Chunnari Chunnari - Let’s Go | Hai Jawani Toh Ishq Hona Hai | Varun, Mrunal, Pooja | Akshay & IP',
        artist: 'Tips Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=J_d_Q3pTYcc',
        cover: 'https://i.ytimg.com/vi/J_d_Q3pTYcc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCRoKR-OMKDnu7vkHoYqg5i-gLb0A'
    },
    {
        name: 'LAAL PARI (Song): Yo Yo Honey Singh | Sajid Nadiadwala | Tarun Mansukhani | Housefull 5',
        nameEng: 'LAAL PARI (Song): Yo Yo Honey Singh | Sajid Nadiadwala | Tarun Mansukhani | Housefull 5',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=KGn-erOG-Bs',
        cover: 'https://i.ytimg.com/vi/KGn-erOG-Bs/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAeYMwixXPMfntCFXitCfZc-ZW6Cg'
    },
    {
        name: 'Aayi Nai -Stree 2 | Shraddha Kapoor | Rajkummar Rao | Sachin-Jigar |Pawan Singh,Simran,Divya,Amitabh',
        nameEng: 'Aayi Nai -Stree 2 | Shraddha Kapoor | Rajkummar Rao | Sachin-Jigar |Pawan Singh,Simran,Divya,Amitabh',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=nFgsBxw-zWQ',
        cover: 'https://i.ytimg.com/vi/nFgsBxw-zWQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCubGT7fd2WcazvquL2Zd2eISaovA'
    },
    {
        name: 'Chikni Chameli - 8K/4k Music Video | Katrina Kaif, Hrithik | Agneepath | Shreya Ghoshal | Ajay-Atul',
        nameEng: 'Chikni Chameli - 8K/4k Music Video | Katrina Kaif, Hrithik | Agneepath | Shreya Ghoshal | Ajay-Atul',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=QcQpqWhTBCE',
        cover: 'https://i.ytimg.com/vi/QcQpqWhTBCE/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA-alb0trt77421tq9YcTrl3phqLg'
    },
    {
        name: 'Naal Nachna (From "Dhurandhar")',
        nameEng: 'Naal Nachna (From "Dhurandhar")',
        artist: 'Shashwat Sachdev',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=P4UnrmPFPA4',
        cover: 'https://i.ytimg.com/vi/P4UnrmPFPA4/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDT-jIBKlYQYRMY1FKy0dqv4M-i-g'
    },
    {
        name: 'Laila Main Laila | Raees | Shah Rukh Khan | Sunny Leone | Pawni Pandey | Ram Sampath',
        nameEng: 'Laila Main Laila | Raees | Shah Rukh Khan | Sunny Leone | Pawni Pandey | Ram Sampath',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=95I5VaR7GeU',
        cover: 'https://i.ytimg.com/vi/95I5VaR7GeU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC5d5AMVz3nAixY-ctPqDMAsiWf1Q'
    },
    {
        name: 'Full Song: O SAKI SAKI | Batla House | Nora Fatehi, Tanishk B,Neha K,Tulsi K, B Praak,Vishal-Shekhar',
        nameEng: 'Full Song: O SAKI SAKI | Batla House | Nora Fatehi, Tanishk B,Neha K,Tulsi K, B Praak,Vishal-Shekhar',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=_uUdJalMaF8',
        cover: 'https://i.ytimg.com/vi/_uUdJalMaF8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCaLDBA-zfdf__ThbRlORso0jxPRg'
    },
    {
        name: 'Fevicol Se Full Video Song Dabangg 2 (Official) ★ Kareena Kapoor ★ Salman Khan',
        nameEng: 'Fevicol Se Full Video Song Dabangg 2 (Official) ★ Kareena Kapoor ★ Salman Khan',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=zE7Pwgl6sLA',
        cover: 'https://i.ytimg.com/vi/zE7Pwgl6sLA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAS07GuG_AAkeYaWnHztotkFV3zPw'
    },
    {
        name: 'Gali Gali Full Video Song | KGF | Neha Kakkar | Mouni Roy | Tanishk Bagchi | Rashmi Virag |T-SERIES',
        nameEng: 'Gali Gali Full Video Song | KGF | Neha Kakkar | Mouni Roy | Tanishk Bagchi | Rashmi Virag |T-SERIES',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=1BVgpX4w0Wk',
        cover: 'https://i.ytimg.com/vi/1BVgpX4w0Wk/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCjOXYOQhOD6R_8nRkKAkFfgzAIqw'
    },
    {
        name: 'AFGHAN JALEBI (YA BABA)',
        nameEng: 'AFGHAN JALEBI (YA BABA)',
        artist: 'Asrar',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=NxzWKLosE7w',
        cover: 'https://i.ytimg.com/vi/NxzWKLosE7w/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCMa669bRaRCHR7oxV34cKuZ9p7_A'
    },
    {
        name: 'Lutt Le Gaya | Dhurandhar | Ranveer Singh, Akshaye Khanna, Shashwat Sachdev, Simran Choudhary',
        nameEng: 'Lutt Le Gaya | Dhurandhar | Ranveer Singh, Akshaye Khanna, Shashwat Sachdev, Simran Choudhary',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=VWCBZpvjZfc',
        cover: 'https://i.ytimg.com/vi/VWCBZpvjZfc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCzjOe5m-elGe8JUYohsvPU_17Udg'
    },
    {
        name: 'Naal Nachna | Dhurandhar | Ranveer Singh, Sara Arjun, Shashwat Sachdev, Afsana Khan, Reble, Irshad',
        nameEng: 'Naal Nachna | Dhurandhar | Ranveer Singh, Sara Arjun, Shashwat Sachdev, Afsana Khan, Reble, Irshad',
        artist: 'Saregama Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=TFTnJzWRTJ8',
        cover: 'https://i.ytimg.com/vi/TFTnJzWRTJ8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCu5yobfpcSmnzrryL5eqgqMY-EfQ'
    },
    {
        name: 'RAID 2: NASHA (Song) | Tamannaah B, Ajay D, Riteish D | Jasmine Sandlas, Sachet T, Jaani | Bhushan K',
        nameEng: 'RAID 2: NASHA (Song) | Tamannaah B, Ajay D, Riteish D | Jasmine Sandlas, Sachet T, Jaani | Bhushan K',
        artist: 'T-Series',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=QPSAjqjylTc',
        cover: 'https://i.ytimg.com/vi/QPSAjqjylTc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLABqV6Uwv5rcUXNLFdPiYsMUIE5Ww'
    },
    {
        name: 'Badshah - DJ Waley Babu | feat Aastha Gill | Party Anthem | DJ Wale Babu',
        nameEng: 'Badshah - DJ Waley Babu | feat Aastha Gill | Party Anthem | DJ Wale Babu',
        artist: 'Sony Music India',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=OulN7vTDq1I',
        cover: 'https://i.ytimg.com/vi/OulN7vTDq1I/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBq7r2cgtsA-_TIZdmAmcTIq0gXgQ'
    },
    {
        name: 'Wakhra Swag | Official Video | Badshah | Navv Inder | Best Punjabi Dance Song | Punjabi Song 2026',
        nameEng: 'Wakhra Swag | Official Video | Badshah | Navv Inder | Best Punjabi Dance Song | Punjabi Song 2026',
        artist: 'Times Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=iMdH_G4N9nY',
        cover: 'https://i.ytimg.com/vi/iMdH_G4N9nY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCiZzPR0-VjSptCrjSE5wC7zhHVJw'
    },
    {
        name: 'Badshah - Aaj Raat Ka Scene Banale | Jazbaa | Shraddha Pandit | Diksha | Jaanu',
        nameEng: 'Badshah - Aaj Raat Ka Scene Banale | Jazbaa | Shraddha Pandit | Diksha | Jaanu',
        artist: 'Zee Music Company',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=exl8JVjQt3Y',
        cover: 'https://i.ytimg.com/vi/exl8JVjQt3Y/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC_MZs-D9toILLN2F6rpn0nB6PtJw'
    },
    {
        name: 'Sorry Sorry |#pawansingh #kajalraghwani #bhojpuri #bhojpurisong @WorldwideRecordsBhojpuri',
        nameEng: 'Sorry Sorry |#pawansingh #kajalraghwani #bhojpuri #bhojpurisong @WorldwideRecordsBhojpuri',
        artist: 'Worldwide Records Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=skaKitbOxrA',
        cover: 'https://i.ytimg.com/vi/skaKitbOxrA/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCQMEbtzk80CCBXQsPR2A-BVM8qHA'
    },
    {
        name: 'Saj Ke Sawar Ke',
        nameEng: 'Saj Ke Sawar Ke',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=BS6EY0HzKvI',
        cover: 'https://i.ytimg.com/vi/BS6EY0HzKvI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDg1UqSj_Z2g5Hz2q9YvEnHmanYJw'
    },
    {
        name: 'Chhalakata Hamro Jawaniya',
        nameEng: 'Chhalakata Hamro Jawaniya',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=zlzR3AOhCmg',
        cover: 'https://i.ytimg.com/vi/zlzR3AOhCmg/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBvBhMRUyMt5K999KIKU7vvnkysKQ'
    },
    {
        name: 'Heroine',
        nameEng: 'Heroine',
        artist: 'R Jay Kang - Topic',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=F7tRt7EuPJQ',
        cover: 'https://i.ytimg.com/vi/F7tRt7EuPJQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLC5atErRtS5MpPcPhfJz-Sw65ZZ8g'
    },
    {
        name: 'Sorry Sorry',
        nameEng: 'Sorry Sorry',
        artist: 'Pawan Singh Official',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=ftUWLRU5rVM',
        cover: 'https://i.ytimg.com/vi/ftUWLRU5rVM/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBo4aRWfBLE0sznjYcZjrm_Y9BTcQ'
    },
    {
        name: 'Palang Sagwan Ke (From "Doli Saja Ke Rakhna")',
        nameEng: 'Palang Sagwan Ke (From "Doli Saja Ke Rakhna")',
        artist: 'Khesari Music World',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=BdMTcZwCokI',
        cover: 'https://i.ytimg.com/vi/BdMTcZwCokI/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCdwl5wfp3YGZmksN_x3tL2ShBWeQ'
    },
    {
        name: '#video | सईयाँ सेवा करे | #Pawan Singh | Saiyan Seva Kare | #Shilpi Raj | New Bhojpuri Song 2025',
        nameEng: '#video | सईयाँ सेवा करे | #Pawan Singh | Saiyan Seva Kare | #Shilpi Raj | New Bhojpuri Song 2025',
        artist: 'Mahi Movies Presents ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=X8X-XyK4CYE',
        cover: 'https://i.ytimg.com/vi/X8X-XyK4CYE/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLARtgC6rkYB-3cVpV-LMoFATnDnFg'
    },
    {
        name: '#Video | Power Star #Pawan Singh | सड़िया | Sadiya | #Shivani Singh | Bhojpuri Hit Song',
        nameEng: '#Video | Power Star #Pawan Singh | सड़िया | Sadiya | #Shivani Singh | Bhojpuri Hit Song',
        artist: 'Aadishakti Films',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=j1PFv7qIPXo',
        cover: 'https://i.ytimg.com/vi/j1PFv7qIPXo/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBx7P9kE4Oo59BmsOeG1u6gx-xwrA'
    },
    {
        name: '#Video | #Pawan Singh | बबुआन | #Shilpi Raj | #Chandani Singh | Bhojpuri Babuan Song',
        nameEng: '#Video | #Pawan Singh | बबुआन | #Shilpi Raj | #Chandani Singh | Bhojpuri Babuan Song',
        artist: 'Sur Music ',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=f30NGPhz36Q',
        cover: 'https://i.ytimg.com/vi/f30NGPhz36Q/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAaWwwTA_kxdemzANfgaNfCj6f6RQ'
    },
    {
        name: '#Video | #Ankush Raja | संतोष पागल | #Santosh_Pagal | Anisha Pandey | #Shivani Singh | #Funny Song',
        nameEng: '#Video | #Ankush Raja | संतोष पागल | #Santosh_Pagal | Anisha Pandey | #Shivani Singh | #Funny Song',
        artist: 'Aadishakti Films',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=jbzfK_PnDyo',
        cover: 'https://i.ytimg.com/vi/jbzfK_PnDyo/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBoxmMdKK16I7Bsec-0tQ2sjTiTsA'
    },
    {
        name: 'Balamuwa Ke Ballam ( Latest Bhojpuri Song 2024 ) Samar Singh & #Namrita Malla',
        nameEng: 'Balamuwa Ke Ballam ( Latest Bhojpuri Song 2024 ) Samar Singh & #Namrita Malla',
        artist: 'T-Series Hamaar Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=B_Y2Ya4e9PY',
        cover: 'https://i.ytimg.com/vi/B_Y2Ya4e9PY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCm3O9qTrjSUskgnlG71YjoCwDRaA'
    },
    {
        name: '#video | चुवे मोर जवानी | #samarsingh | Chuwe Mor Jawani | #bhojpuri Song 2024',
        nameEng: '#video | चुवे मोर जवानी | #samarsingh | Chuwe Mor Jawani | #bhojpuri Song 2024',
        artist: 'Tarana Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=zAp5C-I4RQQ',
        cover: 'https://i.ytimg.com/vi/zAp5C-I4RQQ/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCd-e833FKT3HCSjevJUmmyxBgm0A'
    },
    {
        name: '#Video | मरद हS माथा के दरद | #Shivani Singh | #Parul Yadav | New Bhojpuri Song 2024 | MTR',
        nameEng: '#Video | मरद हS माथा के दरद | #Shivani Singh | #Parul Yadav | New Bhojpuri Song 2024 | MTR',
        artist: 'Maa Tara Records - Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=VygV7LqbUSU',
        cover: 'https://i.ytimg.com/vi/VygV7LqbUSU/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCRCVV3mrrLeyDDrcgKR3RDdT5yQg'
    },
    {
        name: '#Video | #Khesari Lal New Song ~ नथुनिया | Priyanka Singh | Nathuniya | Bhojpuri Naya Gana',
        nameEng: '#Video | #Khesari Lal New Song ~ नथुनिया | Priyanka Singh | Nathuniya | Bhojpuri Naya Gana',
        artist: 'Saregama Hum Bhojpuri',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=iYRqAc10Ii8',
        cover: 'https://i.ytimg.com/vi/iYRqAc10Ii8/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCyRYg28mtvxSVCHlcg3SbgsP4sGA'
    },
    {
        name: 'चली समियाना में आज तोहरे चलते गोली | Arvind Akela Kallu | Chali Samiyana Me Aaj Tohare Chalte Goli',
        nameEng: 'चली समियाना में आज तोहरे चलते गोली | Arvind Akela Kallu | Chali Samiyana Me Aaj Tohare Chalte Goli',
        artist: 'Wave Music',
        movie: 'YouTube',
        year: '2024',
        playlist: 'party',
        src: 'https://music.youtube.com/watch?v=p-P9E9Mgy6c',
        cover: 'https://i.ytimg.com/vi/p-P9E9Mgy6c/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLA_o5gl0YFlsDPaxWbfKSrWmbw2jw'
    }
];

let songIndex = 0;
let currentPlaylistSongs = songs;
let currentPlaylistIndex = 0;

// YouTube IFrame API
let ytPlayer = null;
let ytPlayerReady = false;

function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('yt-player', {
        height: '180', width: '320',
        videoId: getVid(songs[songIndex]),
        playerVars: { autoplay: 0, controls: 0 },
        events: {
            'onReady': function (e) {
                ytPlayerReady = true;
                ytPlayer.setVolume(parseInt(volumeSlider.value));
            },
            'onStateChange': function (e) {
                if (e.data === YT.PlayerState.ENDED) nextSong();
            },
            'onError': function (e) {
                console.log('Error playing video, skipping...', e);
                nextSong();
            }
        }
    });
}

function getVid(song) {
    try { return new URL(song.src).searchParams.get('v'); } catch (e) { return song.src.split('v=')[1].split('&')[0]; }
}

// Initialize
function loadSong(song) {
    title.innerText = song.name;
    cover.src = song.cover;
    
    // Theme mapping
    const themeMap = {
        'bhojpuri': 'bhojpuri.jpg',
        'party': 'bhojpuri.jpg',
        'classics': 'romantic.jpg',
        'romantic': 'romantic.jpg',
        'panjabi': 'punjabi.jpg'
    };
    const bgImg = themeMap[song.playlist] || 'bg.png';
    const bgContainer = document.querySelector('.background-container');
    if (bgContainer) {
        bgContainer.style.backgroundImage = `url('${bgImg}')`;
    }

    if (ytPlayerReady) {
        if (isPlaying) {
            ytPlayer.loadVideoById(getVid(song));
        } else {
            ytPlayer.cueVideoById(getVid(song));
        }
    }
}


function updateViewsActiveSong() {
    // We can highlight songs in the full list if we want to
}

// Render Songs View
let currentlyViewedSongs = songs;
function renderSongsList(playlistId = null) {
    let filteredSongs = songs;
    if (playlistId) {
        filteredSongs = songs.filter(s => s.playlist === playlistId);
        const pl = playlists.find(p => p.id === playlistId);
        if (pl) {
            document.querySelector('#songs-view .view-title').innerText = pl.titleHindi;
            document.querySelector('#songs-view .view-section-title').innerText = pl.titleEng;
            document.querySelector('#songs-view .view-description').innerText = pl.desc;
        }
    } else {
        document.querySelector('#songs-view .view-title').innerText = 'सारे गाने';
        document.querySelector('#songs-view .view-section-title').innerText = 'ALL SONGS';
        document.querySelector('#songs-view .view-description').innerText = 'records, in the order they were released. Every one of them turns up in at least one rotation.';
    }

    currentlyViewedSongs = filteredSongs;
    totalSongsCount.innerText = filteredSongs.length;
    fullSongsList.innerHTML = '';

    filteredSongs.forEach((song, index) => {
        const originalIndex = songs.indexOf(song);
        const item = document.createElement('div');
        item.classList.add('full-song-item');

        let num = (index + 1).toString().padStart(3, '0');

        item.innerHTML = `
            <div class="song-num">${num}</div>
            <div class="song-main-info">
                <div class="song-name-hindi">${song.name}</div>
                <div class="song-movie-eng">${song.nameEng || song.name} - ${song.movie || 'Unknown'}</div>
            </div>
            <div class="song-meta">
                <div class="song-artist">${song.artist}</div>
            </div>
        `;

        item.addEventListener('click', () => {
            currentPlaylistSongs = currentlyViewedSongs;
            currentPlaylistIndex = index;
            songIndex = originalIndex;
            loadSong(songs[songIndex]);
            playSong();
        });

        fullSongsList.appendChild(item);
    });
}

// Render Playlists View
function renderPlaylists() {
    playlistsGrid.innerHTML = '';

    playlists.forEach(pl => {
        const card = document.createElement('div');
        card.classList.add('playlist-card');

        card.innerHTML = `
            <div class="pl-meta">${pl.meta}</div>
            <div class="pl-title-hindi hindi-font">${pl.titleHindi}</div>
            <div class="pl-title-eng">${pl.titleEng}</div>
            <div class="pl-desc">${pl.desc}</div>
        `;

        // Clicking a playlist card filters the songs list
        card.addEventListener('click', () => {
            renderSongsList(pl.id);
            switchView('songs-view');
        });

        playlistsGrid.appendChild(card);
    });
}

// View Switching Logic
function switchView(viewId) {
    homeView.classList.add('hidden');
    songsView.classList.add('hidden');
    playlistsView.classList.add('hidden');

    document.getElementById(viewId).classList.remove('hidden');
    window.scrollTo(0, 0);

    const bgContainer = document.querySelector('.background-container');
    const overlay = document.querySelector('.overlay');
    if (viewId === 'home-view') {
        if (bgContainer) bgContainer.style.opacity = '1';
        if (overlay) overlay.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)';
    } else {
        if (bgContainer) bgContainer.style.opacity = '0';
        if (overlay) overlay.style.background = '#281712';
    }
}

if (radioBtn) radioBtn.addEventListener('click', () => switchView('home-view'));
if (songsBtn) songsBtn.addEventListener('click', () => {
    renderSongsList();
    switchView('songs-view');
});
if (playlistsBtn) playlistsBtn.addEventListener('click', () => switchView('playlists-view'));


function playSong() {
    isPlaying = true;
    playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'; // Pause icon SVG
    if (ytPlayerReady) {
        const vid = getVid(songs[songIndex]);
        const state = ytPlayer.getPlayerState();
        if (state === YT.PlayerState.CUED || state === -1) {
            ytPlayer.loadVideoById(vid);
        } else {
            ytPlayer.playVideo();
        }
    }
}

function pauseSong() {
    isPlaying = false;
    playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>'; // Play icon SVG
    if (ytPlayerReady) ytPlayer.pauseVideo();
}

// Previous song
function prevSong() {
    currentPlaylistIndex--;
    if (currentPlaylistIndex < 0) {
        currentPlaylistIndex = currentPlaylistSongs.length - 1;
    }
    songIndex = songs.indexOf(currentPlaylistSongs[currentPlaylistIndex]);
    if (songIndex === -1) { songIndex = 0; currentPlaylistIndex = 0; }
    loadSong(songs[songIndex]);
    if (isPlaying) playSong();
}

// Next song
function nextSong() {
    currentPlaylistIndex++;
    if (currentPlaylistIndex > currentPlaylistSongs.length - 1) {
        currentPlaylistIndex = 0;
    }
    songIndex = songs.indexOf(currentPlaylistSongs[currentPlaylistIndex]);
    if (songIndex === -1) { songIndex = 0; currentPlaylistIndex = 0; }
    loadSong(songs[songIndex]);
    if (isPlaying) playSong();
}

// Update progress bar
let isDraggingProgress = false;

function updateSliderBackground(slider) {
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value) || 0;
    const percentage = ((val - min) / (max - min)) * 100;
    slider.style.background = `linear-gradient(to right, #f7efe1 ${percentage}%, rgba(255,255,255,0.15) ${percentage}%)`;
}

function updateProgress() {
    if (!ytPlayerReady) return;
    const currentTime = ytPlayer.getCurrentTime() || 0;
    const duration = ytPlayer.getDuration() || 0;

    // Update progress bar width if not dragging
    if (!isDraggingProgress && duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressSlider.value = progressPercent;
        updateSliderBackground(progressSlider);
    }

    // Update current time display
    let currentMins = Math.floor(currentTime / 60);
    let currentSecs = Math.floor(currentTime % 60);
    if (currentSecs < 10) currentSecs = `0${currentSecs}`;
    currTime.innerText = `${currentMins}:${currentSecs}`;

    // Update duration display
    if (duration) {
        let durMins = Math.floor(duration / 60);
        let durSecs = Math.floor(duration % 60);
        if (durSecs < 10) durSecs = `0${durSecs}`;
        durTime.innerText = `${durMins}:${durSecs}`;
    }
}
setInterval(updateProgress, 500);

// Set progress from slider
function setProgress() {
    if (ytPlayerReady) {
        const duration = ytPlayer.getDuration();
        if (duration) ytPlayer.seekTo((progressSlider.value / 100) * duration, true);
    }
    updateSliderBackground(progressSlider);
}

// Volume control
function updateVolume() {
    const vol = parseInt(volumeSlider.value);
    if (ytPlayerReady) ytPlayer.setVolume(vol);
    updateSliderBackground(volumeSlider);
    // Update SVG icon based on volume
    if (vol === 0) {
        muteIcon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';
    } else if (vol < 50) {
        muteIcon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
    } else {
        muteIcon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
    }
}

// Mouse wheel for volume anywhere on player
document.querySelector('.player-container').addEventListener('wheel', (e) => {
    e.preventDefault(); // Prevent scrolling page
    let currentVol = parseInt(volumeSlider.value);
    if (e.deltaY < 0) {
        currentVol = Math.min(currentVol + 5, 100); // Scroll up -> increase vol
    } else {
        currentVol = Math.max(currentVol - 5, 0);   // Scroll down -> decrease vol
    }
    volumeSlider.value = currentVol;
    updateVolume();
});

// Clock updates
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;

    document.getElementById('clock').innerText = `${hours}:${minutes} ${ampm}`;
}

// Online count updates
function updateOnlineCount() {
    // Generate a random number around 100 to simulate live users
    const baseCount = 100;
    const variation = Math.floor(Math.random() * 21) - 10; // -10 to +10  → range: 90–110
    const currentCount = baseCount + variation;
    if (onlineCount) {
        onlineCount.innerText = `${currentCount} online`;
    }
}

// Event Listeners
playBtn.addEventListener('click', () => {
    if (isPlaying) pauseSong();
    else playSong();
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

const playAllBtn = document.getElementById('play-all-btn');
if (playAllBtn) {
    playAllBtn.addEventListener('click', () => {
        if (currentlyViewedSongs.length > 0) {
            currentPlaylistSongs = currentlyViewedSongs;
            currentPlaylistIndex = 0;
            songIndex = songs.indexOf(currentPlaylistSongs[0]);
            loadSong(songs[songIndex]);
            playSong();
        }
    });
}


progressSlider.addEventListener('mousedown', () => isDraggingProgress = true);
progressSlider.addEventListener('mouseup', () => isDraggingProgress = false);
progressSlider.addEventListener('input', setProgress);


// Progress and ended handled by setInterval + onStateChange above
volumeSlider.addEventListener('input', updateVolume);

if (ytBtn) {
    ytBtn.addEventListener('click', () => {
        // Open the currently playing song's playlist
        const currentSong = songs[songIndex];
        const currentPlaylistId = currentSong.playlist;
        const playlistObj = playlists.find(pl => pl.id === currentPlaylistId);
        if (playlistObj && playlistObj.ytLink) {
            window.open(playlistObj.ytLink, '_blank');
        } else {
            // Fallback
            window.open('https://music.youtube.com', '_blank');
        }
    });
}

// Initialize App
renderSongsList();
renderPlaylists();
loadSong(songs[songIndex]);
updateSliderBackground(volumeSlider);
updateSliderBackground(progressSlider);
updateClock();
updateOnlineCount(); // set correct count on page load
setInterval(updateClock, 60000); // update clock every minute
setInterval(updateOnlineCount, 8000); // update online count every 8 seconds
