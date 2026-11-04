function ParticipanteCard({participante, onVotar}){
    const { nome, foto, naRoca } = participante;

    return (
            <article className={naRoca ? 'card card-roca' : 'card'}>
                {naRoca && <span className="selo-roca">Na roça</span>}
                <img src={foto} alt={nome}></img>
                <div className="participante-info">
                    <h2>{nome}</h2>
                    {onVotar && (
                    <button className="botao botao-votar" type="button" onClick={() => onVotar(participante)}>
                        Votar para eliminar
                    </button>)}
                </div>
            </article>
    );
}

export default ParticipanteCard;
