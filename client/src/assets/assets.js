import logo from './logo.svg'
import marvelLogo from './marvelLogo.svg'
import googlePlay from './googlePlay.svg'
import appStore from './appStore.svg'
import screenImage from './screenImage.svg'
import profile from './profile.png'

export const assets = {
    logo,
    marvelLogo,
    googlePlay,
    appStore,
    screenImage,
    profile
}

export const dummyTrailers = [ 
  {
    image: "https://i.ytimg.com/vi/43R9l7EkJwE/hqdefault.jpg?s…BACGAY4AUAB&rs=AOn4CLB-ut4HZYmPdUCrDDZy_czO7MLSTA",
    videoUrl: "https://www.youtube.com/embed/43R9l7EkJwE"
  },
  {
    image: "https://img.youtube.com/vi/-sAOWhvheK8/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/-sAOWhvheK8"
  },
//   {
//     image: "https://img.youtube.com/vi/1pHDWnXmK7Y/maxresdefault.jpg",
//     videoUrl: "https://www.youtube.com/embed/1pHDWnXmK7Y"
//   },
//   {
//     image: "https://img.youtube.com/vi/umiKiW4En9g/maxresdefault.jpg",
//     videoUrl: "https://www.youtube.com/embed/umiKiW4En9g"
//   },
  {
    image: "https://i.ytimg.com/vi/bMgfsdYoEEo/hq720.jpg?sqp=-…BACGAY4AUAB&rs=AOn4CLAzkjXGritL5Hwn5CGtWsHbq2ItTg",
    videoUrl: "https://www.youtube.com/embed/bMgfsdYoEEo"
  },
  {
    image: "https://i.ytimg.com/vi/nb_fFj_0rq8/hq720.jpg?sqp=-…BACGAY4AUAB&rs=AOn4CLCjPOqNNcZ_CCNIPO0KpuUl1O1Duw",
    videoUrl: "https://www.youtube.com/embed/nb_fFj_0rq8"
  },
];

export const dummyInfo = [
    {
    title: "Weapons",
    year: 2025,
    rating: "R",
    duration: "2h 8m",
    genres: ["Dark Comedy", "Psychological Horror", "Supernatural Horror"],
    description: "When all but one child from the same class mysteriously vanish...",
    director: "Zach Cregger",
    writer: "Zach Cregger",
    poster: "https://m.media-amazon.com/images/M/...jpg",
    image: "https://i.ytimg.com/vi/43R9l7EkJwE/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/43R9l7EkJwE",
    popularity: 214,
    popularityChange: 74,
    ratingScore: 7.8,
    likes: 211,
  },
]

const dummyCastsData = [
    { "name": "Milla Jovovich", "profile_path": "https://image.tmdb.org/t/p/original/usWnHCzbADijULREZYSJ0qfM00y.jpg", },
    { "name": "Dave Bautista", "profile_path": "https://image.tmdb.org/t/p/original/snk6JiXOOoRjPtHU5VMoy6qbd32.jpg", },
    { "name": "Arly Jover", "profile_path": "https://image.tmdb.org/t/p/original/zmznPrQ9GSZwcOIUT0c3GyETwrP.jpg", },
    { "name": "Amara Okereke", "profile_path": "https://image.tmdb.org/t/p/original/nTSPtzWu6deZTJtWXHUpACVznY4.jpg", },
    { "name": "Fraser James", "profile_path": "https://image.tmdb.org/t/p/original/mGAPQG2OKTgdKFkp9YpvCSqcbgY.jpg", },
    { "name": "Deirdre Mullins", "profile_path": "https://image.tmdb.org/t/p/original/lJm89neuiVlYISEqNpGZA5kTAnP.jpg", },
    { "name": "Sebastian Stankiewicz", "profile_path": "https://image.tmdb.org/t/p/original/hLN0Ca09KwQOFLZLPIEzgTIbqqg.jpg", },
    { "name": "Tue Lunding", "profile_path": "https://image.tmdb.org/t/p/original/qY4W0zfGBYzlCyCC0QDJS1Muoa0.jpg", },
    { "name": "Jacek Dzisiewicz", "profile_path": "https://image.tmdb.org/t/p/original/6Ksb8ANhhoWWGnlM6O1qrySd7e1.jpg", },
    { "name": "Ian Hanmore", "profile_path": "https://image.tmdb.org/t/p/original/yhI4MK5atavKBD9wiJtaO1say1p.jpg", },
    { "name": "Eveline Hall", "profile_path": "https://image.tmdb.org/t/p/original/uPq4xUPiJIMW5rXF9AT0GrRqgJY.jpg", },
    { "name": "Kamila Klamut", "profile_path": "https://image.tmdb.org/t/p/original/usWnHCzbADijULREZYSJ0qfM00y.jpg", },
    { "name": "Caoilinn Springall", "profile_path": "https://image.tmdb.org/t/p/original/uZNtbPHowlBYo74U1qlTaRlrdiY.jpg", },
    { "name": "Jan Kowalewski", "profile_path": "https://image.tmdb.org/t/p/original/snk6JiXOOoRjPtHU5VMoy6qbd32.jpg", },
    { "name": "Pawel Wysocki", "profile_path": "https://image.tmdb.org/t/p/original/zmznPrQ9GSZwcOIUT0c3GyETwrP.jpg", },
    { "name": "Simon Lööf", "profile_path": "https://image.tmdb.org/t/p/original/cbZrB8crWlLEDjVUoak8Liak6s.jpg", },
    { "name": "Tomasz Cymerman", "profile_path": "https://image.tmdb.org/t/p/original/nTSPtzWu6deZTJtWXHUpACVznY4.jpg", }
]

export const dummyBlogs = [
  {
    id: 1,
    title: "The Evolution of Cinema",
    author: "John Doe",
    date: "Aug 20, 2025",
    excerpt:
      "From silent films to CGI masterpieces, cinema has evolved drastically. Let’s take a look at how technology shaped storytelling on the big screen...",
    image:
      "https://galalitescreens.com/wp-content/uploads/2023/04/Galalite-April-23-Blog-post-min-600x600.webp",
    categories: ["History", "Technology"],
    readingTime: 6,
    featured: true,
  },
  {
    id: 2,
    title: "Top 10 Sci-Fi Movies of All Time",
    author: "Jane Smith",
    date: "Aug 18, 2025",
    excerpt:
      "Science fiction has always pushed the boundaries of imagination. Here are the 10 best sci-fi movies you must watch...",
    image:
      "https://hips.hearstapps.com/popularmechanics/assets/17/18/1493847257-boardgames-lead.jpg",
    categories: ["Sci-Fi", "Lists"],
    readingTime: 4,
    featured: false,
  },
  {
    id: 3,
    title: "Behind the Scenes: How Movies Are Made",
    author: "Chris Evans",
    date: "Aug 15, 2025",
    excerpt:
      "Ever wondered what goes on behind the camera? Discover the fascinating world of filmmaking, from script to screen...",
    image:
      "https://wl-brightside.cf.tsp.li/resize/728x/jpg/8bd/9f7/68ecb754ef86829ada4120c1fc.jpg",
    categories: ["Filmmaking", "Education"],
    readingTime: 5,
    featured: false,
  },
  {
    id: 4,
    title: "The Art of Movie Posters",
    author: "Emily Clark",
    date: "Aug 12, 2025",
    excerpt:
      "Movie posters are more than just advertisements—they're works of art. Explore the evolution and impact of iconic movie posters.",
    image:
      "https://substackcdn.com/image/fetch/$s_!NaBc!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F47aa9940-896f-4d2b-b019-86c78e1df493_1200x600.jpeg",
    categories: ["Art", "Design"],
    readingTime: 3,
    featured: false,
  },
  {
    id: 5,
    title: "How Soundtracks Shape Our Emotions",
    author: "Michael Lee",
    date: "Aug 10, 2025",
    excerpt:
      "A great soundtrack can make or break a film. Dive into the world of movie music and discover how it influences our feelings.",
    image:
      "https://blog.novecore.com/wp-content/uploads/2024/02/music-in-cinema-1024x683.png",
    categories: ["Music", "Analysis"],
    readingTime: 4,
    featured: true,
  },
  {
    id: 6,
    title: "Women Directors Changing Hollywood",
    author: "Sophia Turner",
    date: "Aug 8, 2025",
    excerpt:
      "Meet the trailblazing women directors who are redefining the film industry and breaking new ground in Hollywood.",
    image:
      "https://www.usatoday.com/gcdn/-mm-/af1d0c4c72dfd442933b7b11007b49d95c6ff174/c=0-211-3995-2468/local/-/media/2017/06/13/USATODAY/USATODAY/636329722058694449-XXX-IMG-PATTY-JENKINS-1-1-S2IHR99U-91316202.JPG?width=660&height=373&fit=crop&format=pjpg&auto=webp",
    categories: ["Women", "Industry"],
    readingTime: 5,
    featured: false,
  },
  {
    id: 7,
    title: "Animated Films: Not Just for Kids",
    author: "Liam Johnson",
    date: "Aug 5, 2025",
    excerpt:
      "Animated movies have stories and themes for all ages. Discover some of the best animated films that adults will love too.",
    image:
      "https://sm.mashable.com/t/mashable_me/photo/default/new-project_2tdt.1248.jpg",
    categories: ["Animation", "Family"],
    readingTime: 3,
    featured: false,
  },
  {
    id: 8,
    title: "The Rise of Streaming Platforms",
    author: "Olivia Brown",
    date: "Aug 2, 2025",
    excerpt:
      "Streaming has revolutionized how we watch movies. Explore the impact of Netflix, Disney+, and more on the film industry.",
    image:
      "https://hips.hearstapps.com/hmg-prod/images/gettyimages-1233058340.jpg",
    categories: ["Streaming", "Technology"],
    readingTime: 4,
    featured: false,
  },
  {
    id: 9,
    title: "Cult Classics: Movies That Stood the Test of Time",
    author: "Noah Wilson",
    date: "Jul 30, 2025",
    excerpt:
      "Some movies gain a loyal following long after their release. Here are cult classics that continue to inspire generations.",
    image:
      "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/11/greatest-movies-of-all-time.jpg",
    categories: ["Classics", "Culture"],
    readingTime: 6,
    featured: false,
  },
];

export const dummyShowsData = [
    {
        "_id": "324544",
        "id": 324544,
        "title": "In the Lost Lands",
        "overview": "A queen sends the powerful and feared sorceress Gray Alys to the ghostly wilderness of the Lost Lands in search of a magical power, where she and her guide, the drifter Boyce, must outwit and outfight both man and demon.",
        "poster_path": "https://image.tmdb.org/t/p/original/dDlfjR7gllmr8HTeN6rfrYhTdwX.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/op3qmNhvwEvyT7UFyPbIfQmKriB.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi3555313689/1434659607842-pgv4ql-1751565208646.mp4?Expires=1756280545&Signature=ohwjfZu9DriirkNTFGoPdFkryP2ue~pVmlhDZ6e6l5EG16sXFTmfb30QgaX~zHUbUde0M5aR5eZFUT-1VKTTgoLjodin5XAqKY6MU389Tae6L7E144FJGPC1Z6OS82WL27ui-MfIG83upGZL7kYI9f6gqAdMz53ugbwAzjjXH82L1W9oKATKe9FV7O8kkFOMa2fLLxuhz4glNNt8226QCOBVSCO8-Kojzaf6YlzA4Izv-s7GIAucJdmkbnMZZvT4~n8f4pcW0pwg8XPie1IyKpsTGBmpoUPOywr03y92Rih~oYltCJYE9y4MjEyAyUB06ThLjiiCJlIjyvnOEB7hgA__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 28, "name": "Action" },
            { "id": 14, "name": "Fantasy" },
            { "id": 12, "name": "Adventure" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-02-27",
        "original_language": "en",
        "tagline": "She seeks the power to free her people.",
        "vote_average": 6.4,
        "vote_count": 15000,
        "runtime": 102,
    },
    {
        "_id": "1232546",
        "id": 1232546,
        "title": "Until Dawn",
        "overview": "One year after her sister Melanie mysteriously disappeared, Clover and her friends head into the remote valley where she vanished in search of answers. Exploring an abandoned visitor center, they find themselves stalked by a masked killer and horrifically murdered one by one...only to wake up and find themselves back at the beginning of the same evening.",
        "poster_path": "https://image.tmdb.org/t/p/original/juA4IWO52Fecx8lhAsxmDgy3M3.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/icFWIk1KfkWLZnugZAJEDauNZ94.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi1057474841/1434659607842-pgv4ql-1739563355028.mp4?Expires=1756280031&Signature=iDevL3pQ3AzCZXiJ6FEK~czM-dL51dmpPa-aiBkYWYb~Rti49gD0q9Z0iApkw0l-nkGNknUhAzQJ5E~ghJtz18aaRK6V2Uxbn8JYBcGKx~~WjjXE~yOOBv4tIprHKxw0iJw6wi21zzom-3WdWNP8bs311veTe4FGPwnBqYDXDIO0EE0gDQ8kKzuh-w~oHq-tQpOH~3CNoaFH9zEeDCI5zKuMWgyGv2yIv4bXjfUuiOUW2M4KKZKEkkgvWp6AkTYoIq3qR51Wc1qIHhBlrpxHGvC4PFRcv1FPpr8eVONGYfl619QVjyD7H7afeyqOT1cwDhTX7xCSpimXNj00kgSp6Q__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 27, "name": "Horror" },
            { "id": 9648, "name": "Mystery" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-04-23",
        "original_language": "en",
        "tagline": "Every night a different nightmare.",
        "vote_average": 6.405,
        "vote_count": 18000,
        "runtime": 103,
    },
    {
        "_id": "552524",
        "id": 552524,
        "title": "Lilo & Stitch",
        "overview": "The wildly funny and touching story of a lonely Hawaiian girl and the fugitive alien who helps to mend her broken family.",
        "poster_path": "https://image.tmdb.org/t/p/original/mKKqV23MQ0uakJS8OCE2TfV5jNS.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/7Zx3wDG5bBtcfk8lcnCWDOLM4Y4.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi493340953/1434659607842-pgv4ql-1741796209372.mp4?Expires=1756280082&Signature=LgSHv30PZeBsCRrTQtmbQe1PVJMOHRJounoepw-4r0PCA9WLDdZGQ1H4dnNPKLeGrDG3TmUHGKQjn-Wz78A1v~844dPOOUyRLYNN3vpwFvbV1p-ibD~DisrGP9q4GrnS1NYOY8LpLC-5rxLia4aHefbVuN6S6SlBwPf3nvng7fL~EPlNoNOG9nltzMxGbWzAFe8RVtrfwo7KJHQFOAsHydTlrKOtYQIKmCSbYddc3jwBgg-mx9lyxtaDb21D6KEZ576Bs5eFGoR4wEfVuqGkM6BHZkuXcRmZcTWWAGiOonCdy3xhssaoS2Uzf2yvCg5hipZA7ezs3DslJVNxRGuhfw__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 10751, "name": "Family" },
            { "id": 35, "name": "Comedy" },
            { "id": 878, "name": "Science Fiction" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-05-17",
        "original_language": "en",
        "tagline": "Hold on to your coconuts.",
        "vote_average": 7.117,
        "vote_count": 27500,
        "runtime": 108,
    },
    {
        "_id": "668489",
        "id": 668489,
        "title": "Havoc",
        "overview": "When a drug heist swerves lethally out of control, a jaded cop fights his way through a corrupt city's criminal underworld to save a politician's son.",
        "poster_path": "https://image.tmdb.org/t/p/original/ubP2OsF3GlfqYPvXyLw9d78djGX.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/65MVgDa6YjSdqzh7YOA04mYkioo.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi474401049/1434659607842-pgv4ql-1744039930990.mp4?Expires=1756280167&Signature=jF-~MrDIIlwJiwXcSI67gSqNOmh9a~mfWOb~tVjIS8Ljv7WkfHF9mgyeefHPSSQ~sgS1ohAAS2j3~DvlSAVW1T16XvKxXw42BDSsWYN7m7s4sg34j7M0~vcF-jKYKxR3bRAEwuf5oM5CtDvTOXYM9ZpmxZ8XRinfFtduO9LKFGc1qAjWdzncMkETE~j-vCTqI5SIhKHVsMXXSVmaUV1nVg4lJ~d1LRw92kZKsUSZsyNU~279iA7f9Iyb8mDHQhMOBVwnd44fAYsiXKj2ShEj-ZAFVsECY~OPmZa0CGCQ-2hIBxuSBqFYwrgk0tZdUUxn9MIBKmTYFGTwvpi4J67C3Q__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 28, "name": "Action" },
            { "id": 80, "name": "Crime" },
            { "id": 53, "name": "Thriller" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-04-25",
        "original_language": "en",
        "tagline": "No law. Only disorder.",
        "vote_average": 6.537,
        "vote_count": 35960,
        "runtime": 107,
    },
    {
        "_id": "950387",
        "id": 950387,
        "title": "A Minecraft Movie",
        "overview": "Four misfits find themselves struggling with ordinary problems when they are suddenly pulled through a mysterious portal into the Overworld: a bizarre, cubic wonderland that thrives on imagination. To get back home, they'll have to master this world while embarking on a magical quest with an unexpected, expert crafter, Steve.",
        "poster_path": "https://image.tmdb.org/t/p/original/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/2Nti3gYAX513wvhp8IiLL6ZDyOm.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi2465515545/1434659607842-pgv4ql-1749849812393.mp4?Expires=1756280746&Signature=GMpDTTuZRruxyWmb3-gUwrOVIHk05m~XrBOwm0Mk0J1FfnRVQ4o-whJA-mSTvR4WobhauftTj6U0YAPQbF0~FKqrGiZejlUEkZt-C5YVVhf1WhiDKlqEMBnS~o4x6hHlmbW-fRb~xgBhZWtRCU2RG0HT70bh3Hz3DQDov1sx22ylPXRhhlXN0S6D7-vVAE0qmU0MVj6bbktLYasxzuvPDzisGcZpnCGxtt07pMXWOuAvBJubchkHhqu1HJ9mv2noAjR2-trq3gbtEs-dWmpoqEmbxZqsnK79R2mtTKvVKuBbvOT6bAmyCslskzud1s~l6OzKO6g1~4YaCs~Tol~mTg__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 10751, "name": "Family" },
            { "id": 35, "name": "Comedy" },
            { "id": 12, "name": "Adventure" },
            { "id": 14, "name": "Fantasy" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-03-31",
        "original_language": "en",
        "tagline": "Be there and be square.",
        "vote_average": 6.516,
        "vote_count": 15225,
        "runtime": 101,
    },
    {
        "_id": "575265",
        "id": 575265,
        "title": "Mission: Impossible - The Final Reckoning",
        "overview": "Ethan Hunt and team continue their search for the terrifying AI known as the Entity — which has infiltrated intelligence networks all over the globe — with the world's governments and a mysterious ghost from Hunt's past on their trail. Joined by new allies and armed with the means to shut the Entity down for good, Hunt is in a race against time to prevent the world as we know it from changing forever.",
        "poster_path": "https://image.tmdb.org/t/p/original/z53D72EAOxGRqdr7KXXWp9dJiDe.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/1p5aI299YBnqrEEvVGJERk2MXXb.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi4064659737/1434659607842-pgv4ql-1744034481540.mp4?Expires=1756280629&Signature=bI3CKjODI7y~W8RuHZEYgk2xhJ2IwvLcGYIS2nsumwspsydGghF4iEuer6u6itwQchMs7Kxy0VoKIL0yam2~yHVh4kAb0HQK63eTUYlaMQwc6hIQ2~yB5Py06ETWeGUOJOXvLLlygXy-adL4sqwpLD3gXayAdfxJs1Nb4yjVzShzPQVkuAXaWkfSOO2VrK9L4LhD-r8TEx5uPc8~jjzOWUqPgTNHx8M9UCfBvgbx~vJrkPO4qIia~mi3hmQonS6u8mX24EyIxuaIPUjlh78hPzqp81LqkZQsJSZ0YncQW6EfIDhSAqoEI0nv3Pa9O2nwO9b4TFnnzTI8yzKOrrlT0Q__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 28, "name": "Action" },
            { "id": 12, "name": "Adventure" },
            { "id": 53, "name": "Thriller" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-05-17",
        "original_language": "en",
        "tagline": "Our lives are the sum of our choices.",
        "vote_average": 7.042,
        "vote_count": 19885,
        "runtime": 170,
    },
    {
        "_id": "986056",
        "id": 986056,
        "title": "Thunderbolts*",
        "overview": "After finding themselves ensnared in a death trap, seven disillusioned castoffs must embark on a dangerous mission that will force them to confront the darkest corners of their pasts.",
        "poster_path": "https://image.tmdb.org/t/p/original/m9EtP1Yrzv6v7dMaC9mRaGhd1um.jpg",
        "backdrop_path": "https://image.tmdb.org/t/p/original/rthMuZfFv4fqEU4JVbgSW9wQ8rs.jpg",
        "videoUrl":"https://imdb-video.media-imdb.com/vi2242955289/1434659607842-pgv4ql-1744833291056.mp4?Expires=1756280523&Signature=sEI~RjYtp8ZNlOyPMQUBUZ1WN9x3s8zkreVfkdg95iF-M9GV5jkKsqouEnQFHWwednDPFFp~0IUO5EdbL13IchYvdFaLMI44BoqzOd2Nwc6keMLMdc-SlH1dJmExssNhucJU-nqhvzGBXJiDlxEgrgdxRnEqHHizBCVAj7AoH1AIyFJJyLxwiOupRIDW6lZoB8RaTd46CPUQEhL~3rjJFHvJOAzxdU-VCEYrBQqg9sSXYSiCVKMvfHE4n5lQra8IPLBXxwb-vf3awryWWGZqM832RAVzsd8Y1Gb3p4ta8n29gu0HP2bQK~pyggpO5KXl8ZnM9o7dcQxQbqbhPcVSow__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA",
        "genres": [
            { "id": 28, "name": "Action" },
            { "id": 878, "name": "Science Fiction" },
            { "id": 12, "name": "Adventure" }
        ],
        "casts": dummyCastsData,
        "release_date": "2025-04-30",
        "original_language": "en",
        "tagline": "Everyone deserves a second shot.",
        "vote_average": 7.443,
        "vote_count": 23569,
        "runtime": 127,
    }
]

export const dummyDateTimeData = {
    "2025-07-24": [
        { "time": "2025-07-24T01:00:00.000Z", "showId": "68395b407f6329be2bb45bd1" },
        { "time": "2025-07-24T03:00:00.000Z", "showId": "68395b407f6329be2bb45bd2" },
        { "time": "2025-07-24T05:00:00.000Z", "showId": "68395b407f6329be2bb45bd3" }
    ],
    "2025-07-25": [
        { "time": "2025-07-25T01:00:00.000Z", "showId": "68395b407f6329be2bb45bd4" },
        { "time": "2025-07-25T03:00:00.000Z", "showId": "68395b407f6329be2bb45bd5" },
        { "time": "2025-07-25T05:00:00.000Z", "showId": "68395b407f6329be2bb45bd6" }
    ],
    "2025-07-26": [
        { "time": "2025-07-26T01:00:00.000Z", "showId": "68395b407f6329be2bb45bd7" },
        { "time": "2025-07-26T03:00:00.000Z", "showId": "68395b407f6329be2bb45bd8" },
        { "time": "2025-07-26T05:00:00.000Z", "showId": "68395b407f6329be2bb45bd9" }
    ],
    "2025-07-27": [
        { "time": "2025-07-27T01:00:00.000Z", "showId": "68395b407f6329be2bb45bda" },
        { "time": "2025-07-27T03:00:00.000Z", "showId": "68395b407f6329be2bb45bdb" },
        { "time": "2025-07-27T05:00:00.000Z", "showId": "68395b407f6329be2bb45bdc" }
    ]
}

export const dummyDashboardData = {
    "totalBookings": 14,
    "totalRevenue": 1517,
    "totalUser": 5,
    "activeShows": [
        {
            "_id": "68352363e96d99513e4221a4",
            "movie": dummyShowsData[0],
            "showDateTime": "2025-06-30T02:30:00.000Z",
            "showPrice": 59,
            "occupiedSeats": {
                "A1": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "B1": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "C1": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok"
            },
        },
        {
            "_id": "6835238fe96d99513e4221a8",
            "movie": dummyShowsData[1],
            "showDateTime": "2025-06-30T15:30:00.000Z",
            "showPrice": 81,
            "occupiedSeats": {},
        },
        {
            "_id": "6835238fe96d99513e4221a9",
            "movie": dummyShowsData[2],
            "showDateTime": "2025-06-30T03:30:00.000Z",
            "showPrice": 81,
            "occupiedSeats": {},
        },
        {
            "_id": "6835238fe96d99513e4221aa",
            "movie": dummyShowsData[3],
            "showDateTime": "2025-07-15T16:30:00.000Z",
            "showPrice": 81,
            "occupiedSeats": {
                "A1": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "A2": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "A3": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "A4": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok"
            },
        },
        {
            "_id": "683682072b5989c29fc6dc0d",
            "movie": dummyShowsData[4],
            "showDateTime": "2025-06-05T15:30:00.000Z",
            "showPrice": 49,
            "occupiedSeats": {
                "A1": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "A2": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "A3": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "B1": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "B2": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok",
                "B3": "user_2xO4XPCgWWwWq9EHuQxc5UWqIok"
            },
            "__v": 0
        },
        {
            "_id": "68380044686d454f2116b39a",
            "movie": dummyShowsData[5],
            "showDateTime": "2025-06-20T16:00:00.000Z",
            "showPrice": 79,
            "occupiedSeats": {
                "A1": "user_2xl7eCSUHddibk5lRxfOtw9RMwX",
                "A2": "user_2xl7eCSUHddibk5lRxfOtw9RMwX"
            }
        }
    ]
}


export const dummyBookingData = [
    {
        "_id": "68396334fb83252d82e17295",
        "user": { "name": "GreatStack", },
        "show": {
            _id: "68352363e96d99513e4221a4",
            movie: dummyShowsData[0],
            showDateTime: "2025-06-30T02:30:00.000Z",
            showPrice: 59,
        },
        "amount": 98,
        "bookedSeats": ["D1", "D2"],
        "isPaid": false,
    },
    {
        "_id": "68396334fb83252d82e17295",
        "user": { "name": "GreatStack", },
        "show": {
            _id: "68352363e96d99513e4221a4",
            movie: dummyShowsData[0],
            showDateTime: "2025-06-30T02:30:00.000Z",
            showPrice: 59,
        },
        "amount": 49,
        "bookedSeats": ["A1"],
        "isPaid": true,
    },
    {
        "_id": "68396334fb83252d82e17295",
        "user": { "name": "GreatStack", },
        "show": {
            _id: "68352363e96d99513e4221a4",
            movie: dummyShowsData[0],
            showDateTime: "2025-06-30T02:30:00.000Z",
            showPrice: 59,
        },
        "amount": 147,
        "bookedSeats": ["A1", "A2","A3"],
        "isPaid": true,
    },
]