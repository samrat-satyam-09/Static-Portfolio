import ToggleOff from "@mui/icons-material/ToggleOff";
import ToggleOn from "@mui/icons-material/ToggleOn";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useTheme } from "@/context/ThemeContext";
import { LightMode, DarkMode } from "@mui/icons-material";

export default function Header({ handleAsideOpen }) {
	const [isFullScreen, setIsFullScreen] = useState(false);
	const [iconChange, setIconChange] = useState(false);
	const { theme, toggleTheme } = useTheme();


	// Function to toggle fullscreen mode
	const toggleFullScreen = () => {
		if (!document.fullscreenElement) {
			document.documentElement.requestFullscreen().then(() => {
				setIsFullScreen(true);
			});
		} else {
			document.exitFullscreen().then(() => {
				setIsFullScreen(false);
			});
		}
	};


	// Detect "Ctrl + F" key press to toggle fullscreen
	useEffect(() => {
		const handleKeyDown = (e) => {
			// Check if Ctrl key is held and "F" is pressed
			if (e.ctrlKey && e.key.toLowerCase() === "f") {
				e.preventDefault(); // prevents the browser's default "Find" action
				toggleFullScreen();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isFullScreen]);

	// Change icon on toggle sidebar
	const handleIconChange = () => {
		setIconChange(!iconChange);
	};

	const { data: session } = useSession();

	return (
		<>
			<header className="header flex flex-sb">
				<div style={{ cursor: "default" }} className="logo flex gap-2">
					<h1>Admin</h1>
					{session ?
						<div onClick={handleAsideOpen} className="headerham flex flex-center">
							<span onClick={handleIconChange} className="flex flex-center">
								{iconChange ? (
									<ToggleOn className="toggleon" />
								) : (
									<ToggleOff className="toggleoff" />
								)}
							</span>
						</div> : null}
				</div>
				<div className="rightnav flex gap-2">
					<button onClick={toggleTheme} className="theme-btn">
						{theme === "light" ? <DarkMode /> : <LightMode />}
					</button>
					<div
						className="screenicon"
						onClick={toggleFullScreen}
						title={isFullScreen ? "ExitFullScreen" : "Fullscreen"}
					>
						{isFullScreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
					</div>
					<div className="notification" title="Notification">
						<NotificationsActiveIcon />
					</div>
					<div className="profilenav">
						<img src="/img/user.png" alt="user" />
					</div>
				</div>
			</header>
		</>
	);
}

