function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const handleSum = () => {
    const sum = parseFloat(num1 || 0) + parseFloat(num2 || 0);
    setResult(sum);
  };

  const handleSubtract = () => {
    const difference = parseFloat(num1 || 0) - parseFloat(num2 || 0);
    setResult(difference);
  };

  const handleClear = () => {
    setNum1('');
    setNum2('');
    setResult(null);
  };

  return (
    <div className="p-4 bg-pink-50 rounded-lg mb-4">
      <h3 className="font-bold text-lg mb-2">Ejercicio 5: Calculadora</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Número 1:</label>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Primer número"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Número 2:</label>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Segundo número"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSum}
            className="flex-1 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
          >
            Sumar
          </button>
          <button
            onClick={handleSubtract}
            className="flex-1 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
          >
            Restar
          </button>
          <button
            onClick={handleClear}
            className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
          >
            Limpiar
          </button>
        </div>
        {result !== null && (
          <div className="p-3 bg-white rounded border">
            <p className="text-sm text-gray-600">Resultado:</p>
            <p className="text-2xl font-bold text-blue-600">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}