import { useState } from "react";

function Card({eventData, likeEvent, fetchLikes}) {
    const [likes, setLikes] = useState(0);

    useEffect(() => {
        fetchLikes(eventId, setLikes);
    }, [eventId]);
    
    const handleLike = () => {
        if (!isLoggedIn) {
            return;
        };
        likeEvent(eventId, setLikes);
    };
    return (
        <div className="card">
            <h3>{eventData.name}</h3>
            <div className="likes">
                <p>Likes: {likes}</p>
                <button onClick={handleLike}>Like</button>
            </div>

            <p>{eventData.description}</p>
            <hr></hr>
        </div>
    )
}

export default Card