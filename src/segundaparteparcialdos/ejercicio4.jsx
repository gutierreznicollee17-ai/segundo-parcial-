function RealTimeInput() {
  const [text, setText] = useState('');

  return (
    <div className="p-4 bg-purple-50 rounded-lg mb-4">
      <h3 className="font-bold text-lg mb-2">Ejercicio 4: Entrada en tiempo real</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full px-3 py-2 border rounded-md mb-3"
        placeholder="Escribe en tiempo real..."
      />
      <div className="p-3 bg-white rounded border">
        <p className="text-sm text-gray-600 mb-1">Texto en tiempo real:</p>
        <p className="text-lg font-medium">{text || '(vacío)'}</p>
      </div>
    </div>
  );
}