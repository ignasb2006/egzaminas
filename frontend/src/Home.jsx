import './Home.css';
import './App.css';
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import Card from './components/Card.jsx';

import { getEvents } from './services/auth.js';
import { Link } from 'react-router';

function Home() {
    const [cards, setCards] = useState([]);

    useEffect(() => {
        getEvents().then(setCards);
    }, []);

    async function likeEvent(eventId, setLikes) {
        try {
            const res = await fetch(`http://localhost:3000/likes/${eventId}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
                },
            });

            const data = await res.json();

            if (res.ok) {
                setLikes(data.likes);
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function fetchLikes(eventId, setLikes) {
        try {
            const res = await fetch(`http://localhost:3000/likes/${eventId}/count`);
            const data = await res.json();
            setLikes(data.likes);
        } catch (err) {
            console.error(err);
        }
    }

    const navigate = useNavigate();

    const logOut = () => {
        if (localStorage.getItem("token")){
            localStorage.removeItem("token");
        } else if (sessionStorage.getItem("token")){
            sessionStorage.removeItem("token");
        }
        navigate("/");
    }

    return (
        <>
            <main>
                <nav>
                    <h1>
                        Events
                    </h1>
                    <Link to="/publish">
                        +
                    </Link>
                    <a onClick={logOut}>
                        Log-out
                    </a>
                </nav>
                <section>
                    {cards.map((eventData) => (
                        <Card key={eventData.id} eventData={eventData} likeEvent={likeEvent} fetchLikes={fetchLikes}></Card>
                    ))}
                </section>
            </main>
        </>
    )
}

export default Home