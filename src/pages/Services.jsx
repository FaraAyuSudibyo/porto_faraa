export default function Services() {
    return (
        <main>
            <div className="main-container">
                <section id="services">
                    <div className="services main-container">
                        <h3 className="pre-tittle" style={{ textAlign: 'center', width: '100%' }}>services</h3>
                        <h1 className="section-tittle services-tittle" style={{ textAlign: 'center' }}>Specialized in</h1>

                        <div className="grid-3">
                            <div className="education-container">
                                <div className="service-box">
                                    <h4>HTML</h4>
                                    <p>
                                        HTML adalah bahasa pemrograman atau pengkodean yang digunakan untuk membuat halaman web. 
                                        HTML merupakan singkatan dari Hypertext Markup Language.
                                    </p>
                                </div>

                                <div className="service-box">
                                    <h4>CSS</h4>
                                    <p>
                                        CSS adalah singkatan dari Cascading Style Sheets, yaitu bahasa pemrograman yang digunakan 
                                        untuk menentukan tampilan dan format website.
                                    </p>
                                </div>

                                <div className="service-box">
                                    <h4>JS</h4>
                                    <p>
                                        JavaScript adalah bahasa pemrograman yang digunakan untuk membuat halaman web yang interaktif 
                                        dan dinamis. JavaScript merupakan salah satu teknologi inti dari World Wide Web.
                                    </p>
                                </div>

                                <div className="service-box">
                                    <h4>PHP</h4>
                                    <p>
                                       PHP adalah bahasa pemrograman yang digunakan untuk mengembangkan website dinamis dan interaktif. PHP bekerja di sisi server (server-side), sehingga mampu mengolah data, mengelola komunikasi dengan database, serta menghasilkan tampilan halaman web yang sesuai dengan permintaan pengguna.
                                    </p>
                                </div>

                                <div className="service-box">
                                    <h4>Laravel</h4>
                                    <p>
                                        Laravel adalah framework PHP yang digunakan untuk mempermudah pengembangan aplikasi web secara cepat, terstruktur, dan efisien. Laravel menyediakan berbagai fitur siap pakai seperti sistem routing, pengelolaan database, autentikasi, serta template tampilan, sehingga pengembang tidak perlu membuat semuanya dari awal.
                                    </p>
                                </div>

                                <div className="service-box">
                                    <h4>React JS</h4>
                                    <p>
                                        React JS adalah library JavaScript yang digunakan untuk membangun antarmuka pengguna (user interface) pada aplikasi web secara interaktif dan efisien. React memungkinkan pengembang membuat komponen-komponen yang dapat digunakan kembali, sehingga mempermudah pengelolaan dan pengembangan tampilan aplikasi.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}