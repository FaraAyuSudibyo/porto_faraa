export default function Portfolio() {
   const certificates = [
    { img: "/images/Sertifikat_Dicoding_page-0001.png", title: "Sertifikat Dicoding" },
    { img: "/images/coding_adventure_2.png", title: "Sertifikat Coding Adventure" },
    { img: "/images/coding_adventure.png", title: "Sertifikat Coding Adventure" },
    { img: "/images/ldks.png", title: "Sertifikat LDKS" },
    { img: "/images/Sertifikat_E-Learning_K3.png", title: "Sertifikat E-Learning K3" },
];
    return (
        <main>
            <div className="main-container">
                <section id="portofolio">
                    <div className="portofolio main-container">
                       <h3 className="pre-tittle" style={{ textAlign: 'center', width: '100%' }}>My Works</h3>
                       <h1 className="section-tittle services-tittle" style={{ textAlign: 'center' }}>Featured Portofolio</h1>

                        <div id="Education" className="content">
                            <div className="education-container">
                                {certificates.map((cert, idx) => (
                                    <div className="education-box" key={idx}>
                                        <div className="education-image">
                                            <img src={cert.img} alt={cert.title} />
                                        </div>
                                        <div className="education-info">
                                            <br /><br />
                                            <h3>{cert.title}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}