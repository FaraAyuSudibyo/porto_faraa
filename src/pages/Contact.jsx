export default function Contact() {
    return (
        <main>
            <div className="main-container">
                <section id="contact">
                    <div className="contact main-container">
                        <div className="contact-left">
                            <form className="contact-form" action="https://formspree.io/f/xannngwb" method="POST">
                                <div><input type="text" placeholder="Name" name="name" /></div>
                                <div><input type="email" placeholder="Email" name="email" /></div>
                                <div><textarea name="message" id="message" placeholder="Message" cols="30" rows="12"></textarea></div>
                                <div><button className="btn-submit">Send Message</button></div>
                            </form>
                        </div>
                        <div className="contact-right">
                            <div className="contact-item">
                                <div className="contact-item-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                                        <path d="M12 3c2.131 0 4 1.73 4 3.702 0 2.05-1.714 4.941-4 8.561-2.286-3.62-4-6.511-4-8.561 0-1.972 1.869-3.702 4-3.702zm0-2c-3.148 0-6 2.553-6 5.702 0 3.148 2.602 6.907 6 12.298 3.398-5.391 6-9.15 6-12.298 0-3.149-2.851-5.702-6-5.702zm0 8c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2z"/>
                                    </svg>
                                </div>
                                <div className="contact-item-detail">
                                    <h4>Address</h4>
                                    <a href="https://maps.google.com"><p>Megamendung, Kab.Bogor</p></a>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="contact-item">
                                <div className="contact-item-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                                    </svg>
                                </div>
                                <div className="contact-item-detail">
                                    <h4>Phone</h4>
                                    <a href="https://wa.me/+6285771093208"><p>fara's whatsapp</p></a>
                                </div>
                            </div>

                            {/* Instagram */}
                            <div className="contact-item">
                                <div className="contact-item-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                                    </svg>
                                </div>
                                <div className="contact-item-detail">
                                    <h4>Instagram</h4>
                                    <a href="https://www.instagram.com/farasudibyo_"><p>fara's instagram account</p></a>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="contact-item">
                                <div className="contact-item-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                                        <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/>
                                    </svg>
                                </div>
                                <div className="contact-item-detail">
                                    <h4>Email</h4>
                                    <p>faraayusudibyo@gmail.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}