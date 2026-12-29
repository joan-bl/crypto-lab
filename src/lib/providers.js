// Comisiones públicas aproximadas (revisadas en diciembre de 2026).
// Cambian a menudo y dependen del país, del volumen y del método de pago:
// la app deja editarlas y enlaza la página oficial de cada una.
//
// kind:
//   exchange → compras en un libro de órdenes: comisión + spread/deslizamiento real del libro
//   broker   → app de compra sencilla: comisión + margen sobre el precio (spread)
//   onramp   → pasarela con tarjeta
//   dex      → intercambio descentralizado desde tu propia cartera (ya tienes stablecoins)
//
// withdraw (lo que cobra la plataforma por sacar la cripto a tu cartera; si no está, solo la red):
//   coin       → tarifa fija en la propia moneda, con la red incluida
//   min        → retirada mínima, en la propia moneda
//   serviceEur → cargo fijo en euros que se suma a la comisión de red
// minFees: comisión mínima por tramos [{ below, eur } o { below, pct }]; se cobra la mayor.
//
// Binance no está en la lista: sin licencia europea (MiCA) no admite compras desde España
// desde julio de 2026. Sus precios públicos sí se usan como referencia (ver market.js).

export const CHECKED = "diciembre 2026";

const GBP3_EUR = 3.6; // 3 libras en euros (cambio de diciembre de 2026: 1 £ ≈ 1,20 €)

export const DEFAULT_PROVIDERS = [
  {
    id: "revolutx", name: "Revolut X", kind: "exchange",
    depositLabel: "Desde tu cuenta Revolut", depositPct: 0, depositFixed: 0,
    tradePct: 0.09, canWithdraw: true,
    withdraw: { serviceEur: GBP3_EUR },
    feeNote: "Retirar BTC o ETH cuesta 3 libras (aquí, en euros aproximados) más la comisión de red.",
    source: "https://www.revolut.com/es-ES/legal/crypto-exchange-fees/",
  },
  {
    id: "bitvavo", name: "Bitvavo", kind: "exchange",
    depositLabel: "Transferencia SEPA", depositPct: 0, depositFixed: 0,
    tradePct: 0.25, canWithdraw: true,
    withdraw: { coin: { BTC: 0.000028, ETH: 0.00049 }, min: { BTC: 0.000028, ETH: 0.0007 } },
    feeNote: "La tarifa de retirada de Bitvavo cambia según lo ocupada que esté la red.",
    source: "https://bitvavo.com/en/fees",
  },
  {
    id: "kraken", name: "Kraken Pro", kind: "exchange",
    depositLabel: "Transferencia SEPA", depositPct: 0, depositFixed: 0,
    tradePct: 0.8, canWithdraw: true,
    withdraw: { coin: { BTC: 0.000015, ETH: 0.00016 }, min: { BTC: 0.000218, ETH: 0.000192 } },
    feeNote: "0,80 % si compras al momento; 0,40 % si dejas una orden esperando en el libro.",
    source: "https://www.kraken.com/pro/fees",
  },
  {
    id: "coinbase-adv", name: "Coinbase Advanced", kind: "exchange",
    depositLabel: "Transferencia SEPA", depositPct: 0, depositFixed: 0,
    tradePct: 0.5, canWithdraw: true,
    feeNote: "Tarifa de entrada en Europa desde septiembre de 2026, según la prensa: Coinbase solo enseña su tabla con la sesión iniciada.",
    source: "https://help.coinbase.com/en/coinbase/trading-and-funding/advanced-trade/advanced-trade-fees",
  },
  {
    id: "revolut", name: "Revolut (app normal)", kind: "broker",
    depositLabel: "Desde tu cuenta Revolut", depositPct: 0, depositFixed: 0,
    tradePct: 1.49, spreadPct: 1, canWithdraw: true,
    withdraw: { serviceEur: 3 },
    minFees: [
      { below: 2, pct: 50 }, { below: 5, eur: 0.99 }, { below: 25, eur: 1.49 },
      { below: 100, eur: 1.99 }, { below: 150, eur: 2.49 }, { below: 200, eur: 2.99 },
    ],
    feeNote: "Tarifas de los planes Estándar y Plus. Por debajo de 200 € hay una comisión mínima. Retirar BTC o ETH cuesta 3 € más la comisión de red.",
    spreadNote: "Revolut indica un margen de entre el 0 y el 3 %, que varía; aquí se usa un 1 % como estimación.",
    source: "https://www.revolut.com/es-ES/legal/exchangingcryptocurrenciespersonalfees/",
  },
  {
    id: "coinbase", name: "Coinbase (compra simple)", kind: "broker",
    depositLabel: "Transferencia SEPA", depositPct: 0, depositFixed: 0,
    tradePct: 1.49, spreadPct: 1, canWithdraw: true,
    spreadNote: "Coinbase no publica cifras fijas para la compra simple: la comisión y el margen son estimaciones. Los exactos se ven antes de confirmar.",
    source: "https://help.coinbase.com/en/coinbase/trading-and-funding/pricing-and-fees/fees",
  },
  {
    id: "card", name: "Pasarela con tarjeta (tipo MoonPay)", kind: "onramp",
    depositLabel: "Pago con tarjeta", depositPct: 3.5, depositFixed: 0,
    tradePct: 1, spreadPct: 1, canWithdraw: true,
    spreadNote: "Las pasarelas suelen cobrar 3–5 % por tarjeta más un margen, con un mínimo de unos 4 € por compra que aquí no se suma. El enlace es la tarifa de MoonPay para EE. UU., la única que publica.",
    source: "https://www.moonpay.com/legal/pricing_disclosure",
  },
  {
    id: "uniswap", name: "Uniswap (DEX), si ya tienes USDC en tu cartera", kind: "dex",
    assets: ["ETH"], poolPct: 0.05,
    depositLabel: "", depositPct: 0, depositFixed: 0, tradePct: 0,
    source: "https://docs.uniswap.org/concepts/protocol/fees",
  },
];

export const KIND_LABEL = {
  exchange: "Exchange (libro de órdenes)",
  broker: "App de compra sencilla",
  onramp: "Pasarela con tarjeta",
  dex: "Exchange descentralizado",
};
