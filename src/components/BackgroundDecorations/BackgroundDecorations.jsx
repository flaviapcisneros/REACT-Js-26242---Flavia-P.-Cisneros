import "./BackgroundDecorations.css";

export const BackgroundDecorations = () => {
    return (
        <div className="background-decorations">

            {/* ILUSTRACIONES LATERALES */}
            <div className="background-sides">

                {/* LATERAL IZQUIERDO */}
                <img className="decoration-left decoration-l" src="/img/fondo/L.png" alt="" />
                <img className="decoration-left decoration-annya" src="/img/fondo/annya.png" alt="" />
                <img className="decoration-left decoration-tanjiro" src="/img/fondo/tanjiro.png" alt="" />

                {/* LATERAL DERECHO */}
                <img className="decoration-right decoration-gojo" src="/img/fondo/gojo.png" alt="" />
                <img className="decoration-right decoration-jujutsu" src="/img/fondo/jujutsu%20kaise.png" alt="" />
                <img className="decoration-right decoration-spyfamily" src="/img/fondo/spyfamily.png" alt="" />

            </div>

            {/* IMAGEN INFERIOR */}
            <img
                className="background-footer"
                src="/img/fondo/img%20footer.png"
                alt=""
            />

        </div>
    );
};