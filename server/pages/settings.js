import { AccountCircle } from '@mui/icons-material';
import TuneIcon from '@mui/icons-material/Tune';

export default function Settings() {


    return (
        <>
            <div className="settingpage">
                <video autoPlay muted loop playsinline>
                    <source src="/img/bg.mp4" type="video/mp4" />
                </video>
                <div className="titledashboard flex flex-sb">
                    <div>
                        <h2>Admin <span>Settings</span></h2>
                        <h3>ADMIN PANEL</h3>
                    </div>
                    <div className="breadcrumb">
                        <TuneIcon style={{ fontSize: "50px" }} titleAccess='Manage Profile' />
                    </div>
                </div>

                <div className="profile-settings">
                    <div className="profile-left">
                        <img src="/img/myImage.jpg" alt="Me" className="profile-image" />

                        <div className="profile-info">
                            <div className="profile-header">
                                <h2 className="profile-label">My Profile:</h2>
                                <h3 className="profile-name">
                                    SAMRAT SATYAM 
                                </h3>
                                <span className="my-profission">Software Engineer</span>
                            </div>

                            <div className="profile-field">
                                <h2>Phone:</h2>
                                <input type="text" defaultValue="+91 7349941055" />
                            </div>

                            <div className="profile-field">
                                <h2>Email:</h2>
                                <input type="email" defaultValue="satyamrajmanjhaul18@gmail.com" />
                            </div>

                            <div className="profile-btn-wrap">
                                <button>Save</button>
                            </div>
                        </div>
                    </div>

                    <div className="profile-right">
                        <div className="account-box">
                            <h2 className="account-title">
                                <AccountCircle style={{ fontSize: "30px" }} /> &nbsp; My Account
                            </h2>
                            <hr />
                            <div className="account-details">
                                <h3>
                                    Active Account <br /> <span>Email</span>
                                </h3>
                                <button>Logout</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )


}
