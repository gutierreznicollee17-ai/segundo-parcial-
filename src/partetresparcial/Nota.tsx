import React, { useState } from 'react';


interface NotaProps {
  nota: number;
}


// 2. Componente funcional (FC = FunctionComponent)
const Nota: React.FC<NotaProps> = ({ nota }) => {
  // Estado para controlar si ya se procesó la nota
  const [procesado, setProcesado] = useState(false);
  // Estado para guardar el mensaje resultante
  const [mensaje, setMensaje] = useState<string>('');


  // 3. Función para determinar el mensaje según la nota
  const determinarMensaje = (valor: number): string => {
    if (valor < 0 || valor > 10) {
      return 'Nota Incorrecta';
    } else if (valor >= 7 && valor <= 10) {
      return 'Nota Aprobada';
    } else { // 0 al 6.9
      return 'Nota Reprobada';
    }
  };


  // 4. Handler para el botón
  const handleProcesarNota = () => {
    const resultado = determinarMensaje(nota);
    setMensaje(resultado);
    setProcesado(true);
  };


  return (
    <div>
          <h3>Nota Ingresada: **{nota.toFixed(1)}**</h3>


           <button 
        onClick={handleProcesarNota}
        style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Procesar Nota
      </button>


           {procesado && (
        <p style={{ marginTop: '10px', fontSize: '1.1em', fontWeight: 'bold' }}>
          **Resultado:** {mensaje}
        </p>
      )}
    </div>
  );
};


export default Nota;