import {useRouteError} from "react-router";

const Error = () => {
    const error = useRouteError();
    console.log(error.data);
    return (
        <div>
            <h3>{error.status}</h3>
            <h1>{error.data}</h1>
        </div>
    )
}

export default Error;