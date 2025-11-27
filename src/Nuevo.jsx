import "./estilo.css"
function Nuevo(props){
    return(
        <div className="padre">
            <h1>{props.tit}</h1>
            <h2>HOLA {props.nom}</h2>

        </div>
    );
}
export default Nuevo;