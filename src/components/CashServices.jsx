import { useState } from "react";
import { Copy, Check } from "lucide-react";

const accounts = [
  {
    id: 3,
    image: "/instapaypng.png",
    wallet: "Instapay",
    numbers: [
      {
        owner: "ابراهيم - Ebrahem",
        number: "01228773465",
        code: `01228773465`,
      },
    ],
  },
  {
    id: 1,
    image: "/vodafonepng.png",
    wallet: "Vodafone Cash",
    numbers: [
      {
        owner: "ابراهيم - Ebrahem",
        number: "01022573804",
        code: `*9*7*01022573804*00#`,
      },
      {
        owner: "محمد - Mohamed",
        number: "01012452553",
        code: `*9*7*01012452553*00#`,
      },

      {
        owner: "ابراهيم - Ebrahem",
        number: "01027648754",
        code: `*9*7*01027648754*00#`,
      },
      {
        owner: "يوسف - Yousef",
        number: "01037280579",
        code: `*9*7*01037280579*00#`,
      },
      {
        owner: "يوسف - Yousef",
        number: "01037281379",
        code: `*9*7*01037281379*00#`,
      },
    ],
  },
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement("input");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <button
      onClick={handleCopy}
      className="rounded-md p-2 text-gray-400 transition hover:bg-neutral-800 hover:text-amber-400"
      title={copied ? "Copied" : "Copy"}
    >
      {copied ? (
        <Check size={18} className="text-green-500" />
      ) : (
        <Copy size={18} />
      )}
    </button>
  );
}

export default function CashServices() {
  return (
    <section className="bg-black py-16 px-4">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-10 text-center text-3xl font-bold text-white">
          Payment Methods
        </h2>

        <div className="space-y-6">
          {accounts.map((wallet) => (
            <div
              key={wallet.id}
              className="rounded-xl border border-neutral-800 bg-neutral-900"
            >
              {/* Wallet Header */}
              <div className="flex items-center gap-3 border-b border-neutral-800 px-5 py-4">
                <img
                  src={wallet.image}
                  alt={wallet.wallet}
                  className="h-9 w-9 object-contain"
                />

                <h3 className="text-lg font-semibold text-white">
                  {wallet.wallet}
                </h3>
              </div>

              {/* Numbers */}
              <div className="divide-y divide-neutral-800">
                {wallet.numbers.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-5 py-4"
                  >
                    <div className="w-full">
                      <div className=" flex items-center gap-2 justify-between">
                        <p className="font-mono text-lg font-medium tracking-wide text-white">
                          ({index + 1}) {item.number}
                        </p>

                        <CopyButton text={item.code} />
                      </div>

                      <p className=" text-sm text-gray-400">{item.owner}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
