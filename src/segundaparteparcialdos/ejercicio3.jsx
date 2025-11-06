function BasicForm() {
  const [inputValue, setInputValue] = useState('');
  const [buttonValue, setButtonValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Valores del formulario:\nInput: ${inputValue}\nButton: ${buttonValue}`);
  };

  return (
    <div className="p-4 bg-yellow-50 rounded-lg mb-4">
      <h3 className="font-bold text-lg mb-2">Ejercicio 3: Formulario básico</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Input:</label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Escribe algo..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Button value:</label>
          <input
            type="text"
            value={buttonValue}
            onChange={(e) => setButtonValue(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Valor del botón..."
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}