import CreatePost from "./CreatePost";





const Welcome = ({handleGetStarted}) => {
    return (
        <div>
            <h1 className="text-center mt-5">Welcome to Social Media App</h1>
            <p className="text-center">Connect with friends and the world around you.</p>
            <button className="btn btn-primary d-block mx-auto" onClick={handleGetStarted}>Get Started</button>
        </div>
    );
};
export default Welcome;