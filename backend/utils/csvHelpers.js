const csv = require('fast-csv');

function parseCsvBuffer(buffer) {
  return new Promise((resolve, reject) => {
    const rows = [];
    const stream = csv.parse({ headers: true, trim: true })
      .on('error', error => reject(error))
      .on('data', row => rows.push(row))
      .on('end', rowCount => resolve(rows));

    stream.write(buffer);
    stream.end();
  });
}

module.exports = { parseCsvBuffer };
