import {useNavigate} from 'react-router-dom';

function Home() {
    const navigate = useNavigate();
    const handleRedirect = () =>{
        navigate('/invoice');
    } 
    return (
        <>
            <h1>Home Page</h1>
            <button onClick={handleRedirect}>Go to Invoice Generator Page</button>
        </>
    )
}

export default Home