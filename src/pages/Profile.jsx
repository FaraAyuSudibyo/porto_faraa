export default function Profile() {
    return (
        <div className="profile-container">
            <div className="profile-card">
                <h1 className="profile-title">About me</h1>
                <p className="profile-text">
                    Saya Fara Ayu Sudibyo, saat ini adalah seorang pelajar SMK Wikrama Bogor
                    dengan jurusan Pengembangan Perangkat Lunak dan Gim. Saya memiliki beberapa
                    kemampuan dalam diri saya yaitu bekerja dalam tim, komunikasi yang baik,
                    semangat belajar hal baru, dan kemampuan mengatur waktu diri sendiri.
                </p>
            </div>

            <h2 className="education-main-title">Pendidikan</h2>

            <div className="education-list">
                <div className="education-item">
                    <h3 className="education-item-title">SDN Megamendung 01</h3>
                    <p className="education-item-year">2015 - 2021</p>
                </div>

                <div className="education-item">
                    <h3 className="education-item-title">SMPN 1 Cisarua</h3>
                    <p className="education-item-year">2021 - 2024</p>
                </div>

                <div className="education-item">
                    <h3 className="education-item-title">SMK Wikrama Bogor</h3>
                    <p className="education-item-year">2024 - Sekarang</p>
                    <p className="education-item-major">Jurusan Pengembangan Perangkat Lunak dan Gim (PPLG)</p>
                </div>
            </div>
        </div>
    );
}