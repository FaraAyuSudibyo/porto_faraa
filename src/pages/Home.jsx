import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main>
            <div className="main-container">
                <section id="hero">
                    <div className="hero-left">
                        <h3 className="pre-tittle">My name is</h3>
                        <h1 className="hero-name">
                            Fara <span>Ayu</span> <span>Sudibyo</span>
                        </h1>
                        <p>
                            Saya Fara Ayu Sudibyo, saat ini adalah seorang pelajar SMK
                            Wikrama Bogor dengan jurusan Pengembangan Perangkat Lunak dan Gim.
                        </p>
                    </div>
                    <div className="hero-right">
                        <img src="/images/image.png" alt="Fara Ayu Sudibyo" />
                    </div>
                </section>
            </div>
        </main>
    );
}