interface Props {
  pros: string[];
  cons: string[];
  productName?: string;
}

export default function ProConBox({ pros, cons, productName }: Props) {
  return (
    <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
        <h3 className="font-display font-bold text-green-800 mb-3 flex items-center gap-2">
          <span className="text-green-500">✓</span> Pros {productName ? `of ${productName}` : ""}
        </h3>
        <ul className="space-y-2">
          {pros.map((pro, i) => (
            <li key={i} className="text-sm text-green-900 flex items-start gap-2">
              <span className="text-green-500 mt-0.5 shrink-0">•</span>
              {pro}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
        <h3 className="font-display font-bold text-red-800 mb-3 flex items-center gap-2">
          <span className="text-red-400">✗</span> Cons
        </h3>
        <ul className="space-y-2">
          {cons.map((con, i) => (
            <li key={i} className="text-sm text-red-900 flex items-start gap-2">
              <span className="text-red-400 mt-0.5 shrink-0">•</span>
              {con}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
