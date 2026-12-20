import axios from "axios"

const UNSPLACE_KEY = import.meta.env.VITE_UNSPLACE_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

export async function fetchPhotos(query = 'cat') {
    const res = await axios.get("https://api.unsplash.com/search/photos", {
        params: { query, page: 1, per_page: 30 },
        headers: { Authorization: `Client-ID ${UNSPLACE_KEY}` }
    })

    return res.data.results
}

export async function fetchVideos(query = "cat") {
    const res = await axios.get("https://pixabay.com/api/videos/", {
        params: {
            key: PIXABAY_KEY,
            q: query,
            per_page: 20,
            safesearch: true
        }
    })
    return res.data.hits
}
export async function fetchGIFs(query = "cat") {
    const res = await axios.get(`https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_KEY}&q=${encodeURIComponent(query)}&limit=30&rating=g`)
    return res.data.data
}

