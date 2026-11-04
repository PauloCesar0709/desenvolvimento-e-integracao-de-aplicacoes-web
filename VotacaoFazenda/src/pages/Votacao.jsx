import { useState } from "react";
import { listarNaRoca, listarForaDaRoca, registrarVoto } from "../services/votacaoService";
import ParticipanteCard from "../components/ParticipanteCard";
import { Link } from "react-router-dom";

export default function Votacao(){
    const [ultimoVoto, setUltimoVoto] = useState(null);
    const [votosNaSessao, setVotosNaSessao] = useState(0);
    const naRoca = listarNaRoca();
    const foraDaRoca = listarForaDaRoca();

    function handleVotar(participante){
        registrarVoto(participante.id);
        setUltimoVoto(participante);
        setVotosNaSessao((votos) => votos + 1);
    }

    return (
        <main className="pagina-votacao">
            <section>
                <div>
                    <h1>Quem você quer eliminar?</h1>
                    <p>Cada clique conta um voto para tirar o peão da fazenda.</p>
                </div>

                {ultimoVoto && 
                    <div className="mensagem-voto-realizado">
                        <p>Você votou para eliminar {ultimoVoto.nome}. Você já votou {votosNaSessao} {votosNaSessao === 1 ? 'vez' : 'vezes'}</p>
                        <button className="botao"><a href="./Resultado">Ir para a votação</a></button>
                    </div>
                }
                <div className="grid-roca">
                    {naRoca.map((p) => (
                        <ParticipanteCard
                            key={p.id}
                            participante={p}
                            onVotar={handleVotar}
                        />
                        
                    ))}
                </div>
            </section>
            <section>
                <div>
                    <h2>Demais peões</h2>
                    <p>Fora da roça, não podem receber votos.</p>
                </div>
                <div className="grid-peoes">
                    {foraDaRoca.map((p) => (
                        <ParticipanteCard 
                            key={p.id}
                            participante={p}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
}