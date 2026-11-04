import { useState } from "react";
import { Link } from 'react-router-dom';
import { calcularResultado, calcularTotalVotos, obterVotos, zerarVotos } from "../services/votacaoService";

export default function(){
    const [votos, setVotos] = useState(() => obterVotos());
    
    const total = calcularTotalVotos(votos);
    const resultado = calcularResultado(votos);

    function handleZerar() {
        if (window.confirm('Tem certeza de que deseja zerar todos os votos?')) {
          zerarVotos();
          setVotos({});
        }
      }

    return (
        <main className="pagina-resultado">
            <div>
                <h1>Parcial da eliminação</h1>
                <p>{total} votos computados</p>
            </div>

            {total === 0 ? (
                <div className="sem-resultado">
                    <p>Nenhum voto ainda! Escolha que sai da roça para ver a parcial</p>
                    <button className="botao botao-sem-resultado"><a href="./Votacao">Ir para a votação</a></button>
                </div>
            ) : (
                <div className="resultado">
                    {resultado.map((p, indice) => (
                        <div className={`item-resultado ${indice === 0 ? 'placar-lider' : ''}`} key={p.id}>        
                            <img src={p.foto} alt={p.nome} />
                            <div className="resultado-info">
                                <h2>{p.nome}</h2>
                                {indice === 0 && <span className="selo-lider">Sairia hoje</span>}
                                <div className="barra">
                                    <div className="barra-preenchida" style={{ width: `${p.percentual}%` }} ></div>
                                </div>
                                <p><strong>{p.votos}</strong> votos · {p.percentual.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%</p>
                            </div>
                        </div>
                    ))}
                    <button className="botao botao-zerar" onClick={handleZerar}>Zerar votação</button>
                </div>
            )}
        </main>
    );

}