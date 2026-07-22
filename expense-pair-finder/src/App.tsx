import { useState } from "react";
import "./App.css";

type Purchase = {
  name: string;
  price: number;
};

function App() {
  const [purchases, setPurchases] = useState<Purchase[]>([
    { name: "Laptop Upgrade", price: 3500 },
    { name: "Monitor", price: 1500 },
    { name: "Phone", price: 2800 },
    { name: "Desk", price: 1000 },
    { name: "Chair", price: 2200 },
  ]);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [target, setTarget] = useState("");
  const [result, setResult] = useState<Purchase[] | null>(null);

  const addPurchase = () => {
    const price = Number(amount);

    if (!name.trim() || !price) return;

    setPurchases([
      ...purchases,
      {
        name,
        price,
      },
    ]);

    setName("");
    setAmount("");
    setResult(null);
  };

  const findPair = () => {
    const visited: Record<number, number> = {};

    for (let i = 0; i < purchases.length; i++) {
      const req = Number(target) - purchases[i].price;

      if (visited[req] != null) {
        setResult([
          purchases[visited[req]],
          purchases[i],
        ]);

        return;
      }

      visited[purchases[i].price] = i;
    }

    setResult(null);
  };

  return (
    <main className="app">
      <section className="finder">
        <div className="heading">
          <span className="eyebrow">ALGORITHM → (Two Sum)</span>

          <h1>Budget Pair</h1>

          <p>
            Find two planned purchases that perfectly match your budget.
          </p>
        </div>

        <div className="panel">
          <label>Add planned purchase</label>

          <div className="purchaseInputs">
            <input
              className="nameInput"
              value={name}
              placeholder="Purchase name"
              onChange={(e) => setName(e.target.value)}
            />

            <div className="inputRow">
              <div className="inputWrapper">
                <span>$</span>

                <input
                  type="number"
                  value={amount}
                  placeholder="Price"
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <button
                className="secondary"
                onClick={addPurchase}
              >
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="transactions">
          <div className="sectionHeader">
            <span>Planned purchases</span>
            <span>{purchases.length} items</span>
          </div>

          <div className="purchaseList">
            {purchases.map((purchase, index) => (
              <div className="purchase" key={index}>
                <span>{purchase.name}</span>

                <strong>
                  ${purchase.price.toLocaleString()}
                </strong>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <label>Your budget</label>

          <div className="inputWrapper">
            <span>$</span>

            <input
              type="number"
              value={target}
              placeholder="e.g. 5000"
              onChange={(e) => setTarget(e.target.value)}
            />
          </div>

          <button className="primary" onClick={findPair}>
            Find purchase combination
          </button>
        </div>

        {result && (
          <div className="result">
            <span>BUDGET MATCH FOUND</span>

            <strong>
              {result[0].name} + {result[1].name}
            </strong>

            <p>
              ${result[0].price.toLocaleString()} + $
              {result[1].price.toLocaleString()} = $
              {Number(target).toLocaleString()}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;