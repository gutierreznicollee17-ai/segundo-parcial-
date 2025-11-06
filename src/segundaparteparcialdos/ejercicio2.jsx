S

function NameList({ names }) {
  return (
    <div className="p-4 bg-green-50 rounded-lg mb-4">
      <ul className="list-disc list-inside space-y-1">
        {names.map((name, index) => (
          <li key={index} className="text-gray-700">{name}</li>
        ))}
      </ul>
    </div>
  );
}
