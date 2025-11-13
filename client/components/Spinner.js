import { BarLoader, DotLoader, ScaleLoader, PulseLoader, PacmanLoader } from "react-spinners";

export default function Spinner() {
    return <>
    <div className="pulseloader">
            <PulseLoader color="#f1044f" />
            <h1 className="mt-5">Loading...</h1>
        </div>
    </>
}
