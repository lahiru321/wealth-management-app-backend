const pkg = require('../../package.json');

function getHealth(req, res) {
  res.json({
    status: 'ok',
    service: pkg.name || 'backend',
    version: pkg.version,
    uptimeSec: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}

module.exports = { getHealth };



