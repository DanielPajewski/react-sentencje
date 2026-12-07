import Sentencja from './Sentencja.jsx';

function ListaSentencji({ lista }) {
  return (
    <section className="lista">
      {lista.map((element) => (
        <Sentencja
          key={element.id}
          tekst={element.tekst}
          autor={element.autor}
        />
      ))}
    </section>
  );
}

export default ListaSentencji;
