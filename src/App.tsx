import { useMemo, useState } from 'react';
import { binaryToDecimal } from './utils/binaryToDecimal';
import { validateBinary } from './utils/validateBinary';

function App() {
  const [binaryInput, setBinaryInput] = useState('');
  const validationMessage = validateBinary(binaryInput);

  const decimalResult = useMemo(() => {
    if (validationMessage) {
      return null;
    }

    return binaryToDecimal(binaryInput);
  }, [binaryInput, validationMessage]);

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const newValue = event.target.value;
    setBinaryInput(newValue);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-6 py-12">
        <div className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
          <span className="mb-3 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
            Projeto 01
          </span>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Bin2Dec</h1>

          <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
            Digite um número binário de até 8 dígitos para ver o valor em decimal.
          </p>

          <div className="mt-8">
            <label htmlFor="binaryInput" className="mb-2 block text-sm font-medium text-slate-200">
              Número binário
            </label>

            <input
              id="binaryInput"
              type="text"
              value={binaryInput}
              onChange={handleInputChange}
              placeholder="Ex: 1010"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-slate-100 outline-none transition focus:border-emerald-400"
            />
          </div>

          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-sm text-slate-400">Resultado</p>

            {validationMessage ? (
              <p className="mt-2 text-sm font-medium text-rose-400">{validationMessage}</p>
            ) : (
              <p className="mt-2 text-lg">
                Decimal:{' '}
                <span className="font-semibold text-emerald-300">
                  {decimalResult}
                </span>
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
