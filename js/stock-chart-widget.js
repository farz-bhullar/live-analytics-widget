// --- Stock Chart Widget ---
class StockChartWidget {
  constructor(canvasId, stockNames) {
    this.dataHistory = {}; // store last 60 points for each stock
    stockNames.forEach(stock => this.dataHistory[stock] = []);

    const ctx = document.getElementById(canvasId).getContext("2d");

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: stockNames.map((stock, idx) => ({
          label: stock,
          data: [],
          borderColor: this.randomColor(),
          fill: false,
          tension: 0.2
        }))
      },
      options: {
        responsive: true,
        animation: false,
        scales: {
          x: { type: 'time', time: { unit: 'second', tooltipFormat: 'HH:mm:ss' } },
          y: { beginAtZero: false }
        },
        plugins: { legend: { position: 'top' } }
      }
    });

    this.market = new FakeStockMarket(stockNames, this.onNewPrices.bind(this));
  }

  onNewPrices({ time, prices }) {
    const maxPoints = 60; // last 60 seconds
    this.chart.data.labels.push(time);
    if (this.chart.data.labels.length > maxPoints) this.chart.data.labels.shift();

    this.chart.data.datasets.forEach(ds => {
      ds.data.push(prices[ds.label]);
      if (ds.data.length > maxPoints) ds.data.shift();
    });

    this.chart.update('none');
  }

  addStock(newStock) {
    newStock = newStock.trim().toUpperCase();
    if (!newStock) return;
    if (this.dataHistory[newStock]) {
      alert(`${newStock} already exists`);
      return;
    }
  
    // Add to data history
    this.dataHistory[newStock] = [];
  
    // Add new dataset to chart
    this.chart.data.datasets.push({
      label: newStock,
      data: [],
      borderColor: this.randomColor(),
      fill: false,
      tension: 0.2
    });
  
    // Add stock to FakeStockMarket
    this.market.stocks[newStock] = 100 + Math.random() * 50;
  
    this.chart.update();
  }
  

  randomColor() {
    return `hsl(${Math.random()*360}, 70%, 50%)`;
  }
}