// File: data.js
// type: "direct" = tải thẳng file, không cần vào web
// type: "web"    = phải vào trang web để tải (không có link trực tiếp)

const apps = [
    // ── Web Browsers ─────────────────────────────────────────────────────────
    { name: "Google Chrome", cat: "Web Browsers", desc: "Trình duyệt phổ biến nhất thế giới.", ver: "Latest", size: "Online", dlUrl: "https://dl.google.com/chrome/install/standalone/chrome_installer.exe", type: "direct" },
    { name: "Mozilla Firefox", cat: "Web Browsers", desc: "Trình duyệt mã nguồn mở, bảo mật cao.", ver: "Latest", size: "Online", dlUrl: "https://download.mozilla.org/?product=firefox-latest-ssl&os=win64&lang=vi", type: "direct" },
    { name: "Opera", cat: "Web Browsers", desc: "Trình duyệt tích hợp VPN và AI.", ver: "Latest", size: "Web", dlUrl: "https://www.opera.com/vi/download", type: "web" },
    { name: "Brave", cat: "Web Browsers", desc: "Chặn quảng cáo, duyệt web thần tốc.", ver: "Latest", size: "Web", dlUrl: "https://brave.com/download/", type: "web" },
    { name: "Cốc Cốc", cat: "Web Browsers", desc: "Trình duyệt của người Việt.", ver: "Latest", size: "Online", dlUrl: "https://files1.coccoc.com/browser/x64/coccoc_vi_machine.exe", type: "direct" },
    { name: "Samsung Browser", cat: "Web Browsers", desc: "Trình duyệt mượt mà từ Samsung.", ver: "Latest", size: "Online", dlUrl: "https://browser.samsung.com/media/x64_SamsungBrowserSetup.exe", type: "direct" },
    { name: "Microsoft Edge", cat: "Web Browsers", desc: "Trình duyệt tích hợp Windows, nhẹ và nhanh.", ver: "Latest", size: "Web", dlUrl: "https://www.microsoft.com/en-us/edge/download", type: "web" },

    // ── Messaging ─────────────────────────────────────────────────────────────
    { name: "Discord", cat: "Messaging", desc: "Chat voice/text cho game thủ và cộng đồng.", ver: "Latest", size: "~90MB", dlUrl: "https://discord.com/api/downloads/distributions/app/installers/latest?channel=stable&platform=win&arch=x86", type: "direct" },
    { name: "Telegram", cat: "Messaging", desc: "Nhắn tin siêu tốc, đồng bộ đa thiết bị.", ver: "Latest", size: "~40MB", dlUrl: "https://telegram.org/dl/desktop/win64", type: "direct" },
    { name: "Zoom", cat: "Messaging", desc: "Họp trực tuyến, học online.", ver: "Latest", size: "Web", dlUrl: "https://zoom.us/download", type: "web" },
    { name: "Zalo", cat: "Messaging", desc: "Ứng dụng nhắn tin phổ biến nhất Việt Nam.", ver: "Latest", size: "Web", dlUrl: "https://zalo.me/pc", type: "web" },
    { name: "Microsoft Teams", cat: "Messaging", desc: "Họp nhóm, chat công việc của Microsoft.", ver: "Latest", size: "Web", dlUrl: "https://www.microsoft.com/en-us/microsoft-teams/download-app", type: "web" },
    { name: "Slack", cat: "Messaging", desc: "Chat & cộng tác nhóm chuyên nghiệp.", ver: "Latest", size: "Web", dlUrl: "https://slack.com/downloads/windows", type: "web" },
    { name: "Skype", cat: "Messaging", desc: "Gọi video, nhắn tin miễn phí.", ver: "Latest", size: "Web", dlUrl: "https://www.skype.com/en/get-skype/", type: "web" },

    // ── Media ──────────────────────────────────────────────────────────────────
    { name: "VLC Media Player", cat: "Media", desc: "Phát mọi định dạng video, nhạc.", ver: "3.0.23", size: "~44MB", dlUrl: "https://get.videolan.org/vlc/3.0.23/win64/vlc-3.0.23-win64.exe", type: "direct" },
    { name: "PotPlayer", cat: "Media", desc: "Trình phát video mượt, nhiều định dạng.", ver: "Latest", size: "Web", dlUrl: "https://potplayer.daum.net/", type: "web" },
    { name: "K-Lite Codec Pack", cat: "Media", desc: "Bộ codec toàn diện cho Windows.", ver: "Latest", size: "Web", dlUrl: "https://codecguide.com/download_kl.htm", type: "web" },
    { name: "foobar2000", cat: "Media", desc: "Nghe nhạc nhẹ, chất lượng âm thanh chuẩn.", ver: "Latest", size: "Web", dlUrl: "https://www.foobar2000.org/download", type: "web" },
    { name: "Audacity", cat: "Media", desc: "Chỉnh sửa âm thanh mã nguồn mở.", ver: "Latest", size: "Web", dlUrl: "https://www.audacityteam.org/download/", type: "web" },
    { name: "Spotify", cat: "Media", desc: "Kho nhạc khổng lồ không giới hạn.", ver: "Latest", size: "Web", dlUrl: "https://www.spotify.com/vn-vi/download/windows/", type: "web" },

    // ── Developer Tools ────────────────────────────────────────────────────────
    { name: "Visual Studio Code", cat: "Developer Tools", desc: "Code editor quốc dân của Microsoft.", ver: "Latest", size: "~90MB", dlUrl: "https://code.visualstudio.com/sha/download?build=stable&os=win32-x64-user", type: "direct" },
    { name: "Python 3.12", cat: "Developer Tools", desc: "Ngôn ngữ lập trình AI & Backend.", ver: "3.12.3", size: "~25MB", dlUrl: "https://www.python.org/ftp/python/3.12.3/python-3.12.3-amd64.exe", type: "direct" },
    { name: "Git", cat: "Developer Tools", desc: "Hệ thống quản lý phiên bản mã nguồn.", ver: "Latest", size: "~60MB", dlUrl: "https://github.com/git-for-windows/git/releases/latest/download/Git-64-bit.exe", type: "direct" },
    { name: "Notepad++", cat: "Developer Tools", desc: "Trình soạn thảo code siêu nhẹ.", ver: "Latest", size: "~4MB", dlUrl: "https://github.com/notepad-plus-plus/notepad-plus-plus/releases/latest/download/npp.Installer.x64.exe", type: "direct" },
    { name: "WinSCP", cat: "Developer Tools", desc: "SFTP/FTP client mạnh mẽ cho Windows.", ver: "6.5.6", size: "~12MB", dlUrl: "https://winscp.net/download/WinSCP-6.5.6-Setup.exe", type: "direct" },
    { name: "PuTTY", cat: "Developer Tools", desc: "SSH/Telnet client huyền thoại.", ver: "0.84", size: "~3.5MB", dlUrl: "https://the.earth.li/~sgtatham/putty/latest/w64/putty-64bit-0.84-installer.msi", type: "direct" },
    { name: "Node.js (LTS)", cat: "Developer Tools", desc: "Runtime JavaScript phía server.", ver: "LTS", size: "Web", dlUrl: "https://nodejs.org/en/download/", type: "web" },
    { name: "Docker Desktop", cat: "Developer Tools", desc: "Containerize ứng dụng dễ dàng.", ver: "Latest", size: "Web", dlUrl: "https://www.docker.com/products/docker-desktop/", type: "web" },
    { name: "Windows Terminal", cat: "Developer Tools", desc: "Terminal hiện đại cho Windows.", ver: "Latest", size: "Web", dlUrl: "https://aka.ms/terminal", type: "web" },
    { name: "HeidiSQL", cat: "Developer Tools", desc: "Quản lý cơ sở dữ liệu MySQL/MariaDB.", ver: "Latest", size: "Web", dlUrl: "https://www.heidisql.com/download.php", type: "web" },
    { name: "Postman", cat: "Developer Tools", desc: "Test API nhanh chóng và hiệu quả.", ver: "Latest", size: "Web", dlUrl: "https://www.postman.com/downloads/", type: "web" },

    // ── Utilities ──────────────────────────────────────────────────────────────
    { name: "Everything", cat: "Utilities", desc: "Tìm kiếm file tức thì trên Windows.", ver: "1.4.1.1032", size: "~1.5MB", dlUrl: "https://www.voidtools.com/Everything-1.4.1.1032.x64-Setup.exe", type: "direct" },
    { name: "ShareX", cat: "Utilities", desc: "Chụp màn hình & quay video miễn phí.", ver: "Latest", size: "~5MB", dlUrl: "https://github.com/ShareX/ShareX/releases/latest/download/ShareX-setup.exe", type: "direct" },
    { name: "Rufus", cat: "Utilities", desc: "Tạo USB boot cài Windows nhanh nhất.", ver: "4.6", size: "~1.3MB", dlUrl: "https://github.com/pbatard/rufus/releases/latest/download/rufus-4.6.exe", type: "direct" },
    { name: "CPU-Z", cat: "Utilities", desc: "Kiểm tra thông số CPU, RAM, Bo mạch.", ver: "Latest", size: "~2MB", dlUrl: "https://download.cpuid.com/cpu-z/cpu-z_2.14-en.exe", type: "direct" },
    { name: "GPU-Z", cat: "Utilities", desc: "Kiểm tra thông số card đồ họa chi tiết.", ver: "Latest", size: "Web", dlUrl: "https://www.techpowerup.com/download/techpowerup-gpu-z/", type: "web" },
    { name: "HWiNFO", cat: "Utilities", desc: "Xem thông tin phần cứng chi tiết.", ver: "Latest", size: "Web", dlUrl: "https://www.hwinfo.com/download/", type: "web" },
    { name: "CrystalDiskInfo", cat: "Utilities", desc: "Kiểm tra sức khỏe ổ cứng HDD/SSD.", ver: "Latest", size: "Web", dlUrl: "https://crystalmark.info/en/software/crystaldiskinfo/", type: "web" },
    { name: "WizTree", cat: "Utilities", desc: "Phân tích dung lượng ổ đĩa siêu tốc.", ver: "Latest", size: "Web", dlUrl: "https://diskanalyzer.com/", type: "web" },
    { name: "TeamViewer", cat: "Utilities", desc: "Điều khiển máy tính từ xa.", ver: "Latest", size: "Web", dlUrl: "https://www.teamviewer.com/en/download/windows/", type: "web" },
    { name: "AnyDesk", cat: "Utilities", desc: "Remote desktop siêu mượt.", ver: "Latest", size: "Web", dlUrl: "https://anydesk.com/en/downloads/windows", type: "web" },
    { name: "UltraViewer", cat: "Utilities", desc: "Điều khiển máy tính từ xa nội địa.", ver: "Latest", size: "Web", dlUrl: "https://www.ultraviewer.net/vi/download.html", type: "web" },
    { name: "CCleaner", cat: "Utilities", desc: "Dọn dẹp rác máy tính tối ưu.", ver: "Latest", size: "Web", dlUrl: "https://www.ccleaner.com/ccleaner/download", type: "web" },
    { name: "UniKey", cat: "Utilities", desc: "Gõ tiếng Việt không thể thiếu.", ver: "Latest", size: "Web", dlUrl: "https://www.unikey.org/", type: "web" },
    { name: "Bulk Rename Utility", cat: "Utilities", desc: "Đổi tên hàng loạt file dễ dàng.", ver: "Latest", size: "Web", dlUrl: "https://www.bulkrenameutility.co.uk/Download.php", type: "web" },
    { name: "Ventoy", cat: "Utilities", desc: "USB boot đa ISO, không cần format.", ver: "Latest", size: "Web", dlUrl: "https://www.ventoy.net/en/download.html", type: "web" },

    // ── Compression ────────────────────────────────────────────────────────────
    { name: "7-Zip", cat: "Compression", desc: "Nén file mã nguồn mở mạnh mẽ nhất.", ver: "26.01", size: "~1.6MB", dlUrl: "https://www.7-zip.org/a/7z2601-x64.exe", type: "direct" },
    { name: "WinRAR", cat: "Compression", desc: "Phần mềm nén file huyền thoại.", ver: "Latest", size: "Web", dlUrl: "https://www.win-rar.com/download.html", type: "web" },
    { name: "NanaZip", cat: "Compression", desc: "Fork hiện đại của 7-Zip cho Windows 11.", ver: "Latest", size: "Web", dlUrl: "https://github.com/M2TeamArchived/NanaZip/releases/latest", type: "web" },

    // ── Documents ──────────────────────────────────────────────────────────────
    { name: "SumatraPDF", cat: "Documents", desc: "Đọc PDF siêu nhẹ, mở file tức thì.", ver: "3.6.1", size: "~10MB", dlUrl: "https://www.sumatrapdfreader.org/dl/rel/3.6.1/SumatraPDF-3.6.1-64-install.exe", type: "direct" },
    { name: "Foxit Reader", cat: "Documents", desc: "Đọc PDF nhẹ nhàng, đa năng.", ver: "Latest", size: "Web", dlUrl: "https://www.foxit.com/pdf-reader/", type: "web" },
    { name: "Adobe Acrobat Reader", cat: "Documents", desc: "Đọc và ký PDF chính hãng Adobe.", ver: "Latest", size: "Web", dlUrl: "https://get.adobe.com/reader/", type: "web" },
    { name: "LibreOffice", cat: "Documents", desc: "Bộ ứng dụng văn phòng miễn phí.", ver: "Latest", size: "Web", dlUrl: "https://www.libreoffice.org/download/download-libreoffice/", type: "web" },
    { name: "Okular", cat: "Documents", desc: "Đọc đa định dạng tài liệu mã nguồn mở.", ver: "Latest", size: "Web", dlUrl: "https://okular.kde.org/download/", type: "web" },

    // ── Microsoft Office (C2R – link gốc từ Microsoft, nguồn massgrave.dev) ──
    { name: "Office 365 ProPlus (VI)", cat: "Microsoft Office", desc: "M365 đầy đủ tiếng Việt: Word, Excel, PowerPoint, Outlook, Access, Publisher, OneDrive.", ver: "Latest", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=O365ProPlusRetail&platform=x64&language=vi-vn&version=O16GA", type: "direct" },
    { name: "Office 365 ProPlus (EN)", cat: "Microsoft Office", desc: "M365 ProPlus tiếng Anh – luôn cập nhật tính năng mới nhất.", ver: "Latest", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=O365ProPlusRetail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Office 2024 ProPlus", cat: "Microsoft Office", desc: "Office 2024 Professional Plus – mua một lần dùng mãi.", ver: "2024", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=ProPlus2024Retail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Office 2021 ProPlus", cat: "Microsoft Office", desc: "Office 2021 Professional Plus.", ver: "2021", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=ProPlus2021Retail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Office 2021 Home & Business", cat: "Microsoft Office", desc: "Word, Excel, OneNote, Outlook, PowerPoint.", ver: "2021", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=HomeBusiness2021Retail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Office 2019 ProPlus", cat: "Microsoft Office", desc: "Office 2019 Professional Plus.", ver: "2019", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=ProPlus2019Retail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Office 2016 ProPlus", cat: "Microsoft Office", desc: "Office 2016 Professional Plus.", ver: "2016", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=ProPlusRetail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Visio 2021 Pro", cat: "Microsoft Office", desc: "Vẽ sơ đồ chuyên nghiệp Microsoft Visio.", ver: "2021", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=VisioPro2021Retail&platform=x64&language=en-us&version=O16GA", type: "direct" },
    { name: "Project 2021 Pro", cat: "Microsoft Office", desc: "Quản lý dự án Microsoft Project.", ver: "2021", size: "~Online", dlUrl: "https://c2rsetup.officeapps.live.com/c2r/download.aspx?ProductreleaseID=ProjectPro2021Retail&platform=x64&language=en-us&version=O16GA", type: "direct" },

    // ── Imaging ────────────────────────────────────────────────────────────────
    { name: "GIMP", cat: "Imaging", desc: "Chỉnh sửa ảnh thay thế Photoshop.", ver: "Latest", size: "Web", dlUrl: "https://www.gimp.org/downloads/", type: "web" },
    { name: "IrfanView", cat: "Imaging", desc: "Xem ảnh siêu nhẹ, hàng trăm định dạng.", ver: "Latest", size: "Web", dlUrl: "https://www.irfanview.com/", type: "web" },
    { name: "Krita", cat: "Imaging", desc: "Vẽ kỹ thuật số chuyên nghiệp miễn phí.", ver: "Latest", size: "Web", dlUrl: "https://krita.org/en/download/", type: "web" },
    { name: "Inkscape", cat: "Imaging", desc: "Thiết kế đồ họa vector miễn phí.", ver: "Latest", size: "Web", dlUrl: "https://inkscape.org/release/", type: "web" },
    { name: "Blender", cat: "Imaging", desc: "Đồ họa 3D mã nguồn mở đỉnh cao.", ver: "Latest", size: "Web", dlUrl: "https://www.blender.org/download/", type: "web" },

    // ── Security ───────────────────────────────────────────────────────────────
    { name: "Malwarebytes", cat: "Security", desc: "Diệt virus và phần mềm độc hại.", ver: "Latest", size: "Web", dlUrl: "https://www.malwarebytes.com/mwb-download", type: "web" },
    { name: "Kaspersky Free", cat: "Security", desc: "Antivirus miễn phí mạnh mẽ.", ver: "Latest", size: "Web", dlUrl: "https://www.kaspersky.com/free-antivirus", type: "web" },
    { name: "Bitwarden", cat: "Security", desc: "Quản lý mật khẩu mã nguồn mở.", ver: "Latest", size: "~100MB", dlUrl: "https://github.com/bitwarden/clients/releases/latest/download/Bitwarden-Installer-latest.exe", type: "direct" },
    { name: "VeraCrypt", cat: "Security", desc: "Mã hóa ổ đĩa và file tuyệt đối.", ver: "Latest", size: "Web", dlUrl: "https://www.veracrypt.fr/en/Downloads.html", type: "web" },
    { name: "ProtonVPN", cat: "Security", desc: "VPN miễn phí, không giới hạn băng thông.", ver: "Latest", size: "Web", dlUrl: "https://protonvpn.com/download", type: "web" },

    // ── AI Tools ───────────────────────────────────────────────────────────────
    { name: "Ollama", cat: "AI Tools", desc: "Chạy AI local trên máy tính.", ver: "Latest", size: "~Online", dlUrl: "https://ollama.com/download/OllamaSetup.exe", type: "direct" },
    { name: "LM Studio", cat: "AI Tools", desc: "Chạy LLM offline giao diện đẹp.", ver: "Latest", size: "Web", dlUrl: "https://lmstudio.ai/", type: "web" },
    { name: "ChatGPT Desktop", cat: "AI Tools", desc: "Ứng dụng ChatGPT cho Windows.", ver: "Latest", size: "Web", dlUrl: "https://openai.com/chatgpt/download/", type: "web" },
    { name: "Jan", cat: "AI Tools", desc: "Chạy LLM local, giao diện đơn giản.", ver: "Latest", size: "Web", dlUrl: "https://jan.ai/", type: "web" },

    // ── Creator ────────────────────────────────────────────────────────────────
    { name: "OBS Studio", cat: "Creator", desc: "Livestream và quay màn hình chuyên nghiệp.", ver: "32.1.2", size: "~150MB", dlUrl: "https://github.com/obsproject/obs-studio/releases/download/32.1.2/OBS-Studio-32.1.2-Windows-x64-Installer.exe", type: "direct" },
    { name: "HandBrake", cat: "Creator", desc: "Chuyển đổi định dạng video miễn phí.", ver: "1.11.1", size: "~24MB", dlUrl: "https://github.com/HandBrake/HandBrake/releases/latest/download/HandBrake-1.11.1-x86_64-Win_GUI.exe", type: "direct" },
    { name: "DaVinci Resolve", cat: "Creator", desc: "Dựng phim chuyên nghiệp.", ver: "Latest", size: "Web", dlUrl: "https://www.blackmagicdesign.com/products/davinciresolve", type: "web" },
    { name: "CapCut", cat: "Creator", desc: "Chỉnh sửa video dễ dùng.", ver: "Latest", size: "Web", dlUrl: "https://www.capcut.com/", type: "web" },
    { name: "Kdenlive", cat: "Creator", desc: "Dựng video mã nguồn mở, nhẹ và mạnh.", ver: "Latest", size: "Web", dlUrl: "https://kdenlive.org/en/download/", type: "web" },

    // ── Cloud ──────────────────────────────────────────────────────────────────
    { name: "Google Drive", cat: "Cloud", desc: "Đồng bộ dữ liệu với Google Drive.", ver: "Latest", size: "Web", dlUrl: "https://www.google.com/drive/download/", type: "web" },
    { name: "OneDrive", cat: "Cloud", desc: "Lưu trữ đám mây Microsoft.", ver: "Latest", size: "Web", dlUrl: "https://www.microsoft.com/microsoft-365/onedrive/download", type: "web" },
    { name: "Dropbox", cat: "Cloud", desc: "Lưu trữ và chia sẻ dữ liệu.", ver: "Latest", size: "Web", dlUrl: "https://www.dropbox.com/downloading", type: "web" },
    { name: "MEGA", cat: "Cloud", desc: "Cloud 20GB miễn phí, mã hóa đầu cuối.", ver: "Latest", size: "Web", dlUrl: "https://mega.io/desktop", type: "web" },

    // ── Runtime ────────────────────────────────────────────────────────────────
    { name: "Microsoft Visual C++ Redist.", cat: "Runtime", desc: "Thành phần bắt buộc cho nhiều phần mềm.", ver: "Latest", size: "~25MB", dlUrl: "https://aka.ms/vs/17/release/vc_redist.x64.exe", type: "direct" },
    { name: ".NET Desktop Runtime", cat: "Runtime", desc: "Chạy ứng dụng .NET trên Windows.", ver: "Latest", size: "Web", dlUrl: "https://dotnet.microsoft.com/en-us/download", type: "web" },
    { name: "DirectX Runtime", cat: "Runtime", desc: "Hỗ trợ game và đồ họa DirectX.", ver: "Latest", size: "Web", dlUrl: "https://www.microsoft.com/en-us/download/details.aspx?id=35", type: "web" },
    { name: "Java (JRE)", cat: "Runtime", desc: "Java Runtime cho ứng dụng Java.", ver: "Latest", size: "Web", dlUrl: "https://www.java.com/en/download/", type: "web" },
    { name: "WebView2 Runtime", cat: "Runtime", desc: "Thành phần WebView2 cho nhiều app Windows.", ver: "Latest", size: "Web", dlUrl: "https://developer.microsoft.com/en-us/microsoft-edge/webview2/", type: "web" },

    // ── Gaming ─────────────────────────────────────────────────────────────────
    { name: "Steam", cat: "Gaming", desc: "Kho game PC lớn nhất thế giới.", ver: "Latest", size: "~3MB", dlUrl: "https://cdn.cloudflare.steamstatic.com/client/installer/SteamSetup.exe", type: "direct" },
    { name: "Epic Games Launcher", cat: "Gaming", desc: "Nhận game miễn phí hàng tuần.", ver: "Latest", size: "~2MB", dlUrl: "https://launcher-public-service-prod06.ol.epicgames.com/launcher/api/installer/download/EpicGamesLauncherInstaller.msi", type: "direct" },
    { name: "MSI Afterburner", cat: "Gaming", desc: "Ép xung GPU, theo dõi FPS trong game.", ver: "Latest", size: "Web", dlUrl: "https://www.msi.com/Landing/afterburner/graphics-cards", type: "web" },
    { name: "Playnite", cat: "Gaming", desc: "Quản lý tất cả game từ mọi nền tảng.", ver: "Latest", size: "Web", dlUrl: "https://playnite.link/download.html", type: "web" },
    { name: "GOG Galaxy", cat: "Gaming", desc: "Kho game DRM-Free, gộp tất cả launcher.", ver: "Latest", size: "Web", dlUrl: "https://www.gog.com/galaxy", type: "web" },
    { name: "Riot Client", cat: "Gaming", desc: "VALORANT, LMHT và các tựa game Riot.", ver: "Latest", size: "Web", dlUrl: "https://www.riotgames.com/en", type: "web" },
    { name: "EA App", cat: "Gaming", desc: "FIFA, Battlefield, The Sims.", ver: "Latest", size: "Web", dlUrl: "https://www.ea.com/ea-app", type: "web" },

    // ── Driver Tools ───────────────────────────────────────────────────────────
    { name: "NVIDIA App", cat: "Driver Tools", desc: "Driver VGA NVIDIA chính thức.", ver: "Latest", size: "Web", dlUrl: "https://www.nvidia.com/en-us/software/nvidia-app/", type: "web" },
    { name: "AMD Software Adrenalin", cat: "Driver Tools", desc: "Driver VGA AMD mới nhất.", ver: "Latest", size: "Web", dlUrl: "https://www.amd.com/en/support/download/drivers.html", type: "web" },
    { name: "Intel Driver & Support", cat: "Driver Tools", desc: "Cập nhật driver Intel chính hãng.", ver: "Latest", size: "Web", dlUrl: "https://www.intel.com/content/www/us/en/support/detect.html", type: "web" },
    { name: "Snappy Driver Installer", cat: "Driver Tools", desc: "Cài driver offline hoàn toàn miễn phí.", ver: "Latest", size: "Web", dlUrl: "https://www.glenn.delahoy.com/snappy-driver-installer-origin/", type: "web" },
    { name: "Driver Booster", cat: "Driver Tools", desc: "Tự động cập nhật driver dễ dàng.", ver: "Latest", size: "Web", dlUrl: "https://www.iobit.com/en/driver-booster.php", type: "web" },
];