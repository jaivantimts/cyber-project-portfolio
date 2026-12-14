import {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import {fetchMe, logout} from '../api/auth';
export default function Portfolio() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        async function load(){
            try {
                const data = await fetchMe();
                setUser(data);
            }catch{
                logout();
                navigate('/login');
            }
        }
        load();
    }, [navigate]);
    function handleLogout() {
        logout();
        navigate('/login');
    }
    if (!user) {
        return <p className="loading">Loading...</p>;
    }
    const date= new Date(user, currentDate).tolocaleDateString(undefined,{
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    return (
        <div className="portfolio-container">
            <h1>Welcome, {user.name}!</h1>
            <p className="date">Today is {date}</p>
            <p className="email">{user.email}</p>
            <button onClick={handleLogout}>Log Out</button>
        </div>
    );
}