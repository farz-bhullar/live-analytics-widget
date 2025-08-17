// --- Fake Stock Price Simulator ---
class FakeStockMarket {
  constructor(stocks, updateCallback, interval = 1000) {
    this.stocks = {};
    stocks.forEach(stock => this.stocks[stock] = 100 + Math.random() * 50); // initial price
    this.updateCallback = updateCallback;
    this.interval = interval;
    this.start();
  }

  pause() {
    clearInterval(this.timer);
  }
  
  start() {
    if(this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      const updates = {};
      for (let stock in this.stocks) {
        const change = (Math.random() - 0.5) * 2;
        this.stocks[stock] = Math.max(0, this.stocks[stock] + change);
        updates[stock] = this.stocks[stock];
      }
      this.updateCallback({ time: new Date(), prices: updates });
    }, this.interval);
  }

  resetChart() {
    this.chart.data.labels = [];
    this.chart.data.datasets.forEach(ds => ds.data = []);
    this.chart.update();
  }

  setIntervalRate(interval) {
    clearInterval(this.timer);
    this.interval = interval;
    this.start();
  }
}