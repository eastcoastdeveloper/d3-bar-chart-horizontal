const data = [
  { name: 'Apples', value: 30 },
  { name: 'Bananas', value: 80 },
  { name: 'Cherries', value: 45 },
  { name: 'Dates', value: 60 },
  { name: 'Elderberries', value: 20 },
  { name: 'Figs', value: 90 },
  { name: 'Grapes', value: 55 },
];

const svg = d3.select('svg');
const width = +svg.attr('width');
const height = +svg.attr('height');
const margin = { top: 20, right: 30, bottom: 30, left: 100 };
const chartWidth = width - margin.left - margin.right;
const chartHeight = height - margin.top - margin.bottom;

const x = d3
  .scaleLinear()
  .domain([0, d3.max(data, (d) => d.value)])
  .range([0, chartWidth]);

const y = d3
  .scaleBand()
  .domain(data.map((d) => d.name))
  .range([0, chartHeight])
  .padding(0.2);

const g = svg
  .append('g')
  .attr('transform', `translate(${margin.left},${margin.top})`);

// X axis (on top)
g.append('g').attr('class', 'axis').call(d3.axisTop(x).ticks(5));

// Y axis (labels)
g.append('g').attr('class', 'axis').call(d3.axisLeft(y));

// Bars
g.selectAll('.bar')
  .data(data)
  .enter()
  .append('rect')
  .attr('class', 'bar')
  .attr('y', (d) => y(d.name))
  .attr('height', y.bandwidth())
  .attr('x', 0)
  .attr('width', (d) => x(d.value));

// Value labels (optional)
g.selectAll('.label')
  .data(data)
  .enter()
  .append('text')
  .attr('class', 'label')
  .attr('x', (d) => x(d.value) + 5)
  .attr('y', (d) => y(d.name) + y.bandwidth() / 2)
  .attr('dy', '0.35em')
  .text((d) => d.value);
