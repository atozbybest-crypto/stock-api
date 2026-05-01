export default function handler(req, res) {
  const symbol = req.query.symbol || "ITC";

  res.status(200).json({
    symbol: symbol,
    price: 420.35,
    change: 1.25,
    changePercent: 0.30,
    message: "Stock API is working"
  });
}