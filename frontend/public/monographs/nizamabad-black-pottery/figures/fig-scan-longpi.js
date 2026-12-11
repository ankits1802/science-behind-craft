BP.figure('fig-scan-longpi', function (fig, kit) {
  'use strict';
  kit.need('three')
    .then(function () { return Promise.all([kit.need('addons'), kit.need('scan')]); })
    .then(function () { if (window.KVScan) window.KVScan.shelf(fig, kit); }, function () {});
});
