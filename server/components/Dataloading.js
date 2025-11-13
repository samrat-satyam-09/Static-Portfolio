import {
    DotLoader,
    MoonLoader,
    PacmanLoader,
    ClipLoader,
    RingLoader,
    PulseLoader,
    ScaleLoader
} from "react-spinners";

export default function Dataloading() {
    return <>
        {/* <div className="loader">
            <div className="justify-content-center overlay-blur jimu-primary-loading"></div>
        </div> */}
        <div className="overlay-blurs">
            <ScaleLoader className="overlays" color="#f1044f" />
            <h1 className="mt-5">Loading...</h1>
        </div>
    </>
}